import { assetResponse } from './embedded-assets.mjs';
import { statistics } from './statistics.mjs';
import { mobileRoutes } from './mobile-api.mjs';

const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

async function checkLinkStatus(DB, linkId) {
  if (!DB) throw new Error('Tracking database unavailable');
  let row;
  try {
    const stmt = DB.prepare('SELECT expires_at, revoked FROM links WHERE id = ?').bind(linkId);
    if (typeof stmt?.first !== 'function') return { active: true, expiresAt: null };
    row = await stmt.first();
  } catch (error) {
    if (/no such column|no such table/i.test(String(error?.message || ''))) {
      return { active: true, expiresAt: null };
    }
    throw error;
  }
  if (!row) return { active: true, expiresAt: null };
  const expiresAt = row.expires_at || null;
  if (row.revoked) return { active: false, reason: 'revoked', expiresAt };
  if (expiresAt && Number.isFinite(Date.parse(expiresAt)) && Date.parse(expiresAt) <= Date.now()) {
    return { active: false, reason: 'expired', expiresAt };
  }
  return { active: true, expiresAt };
}

const handler = {
  async fetch(request, env) {
    const u = new URL(request.url);
    const origin = request.headers.get('origin');
    const allowedOrigins = String(env.SITE_ORIGIN || '').split(',').map((x) => x.trim()).filter(Boolean);
    const originAllowed = Boolean(origin && allowedOrigins.includes(origin));
    const cors = {
      ...(originAllowed ? { 'Access-Control-Allow-Origin': origin } : allowedOrigins[0] ? { 'Access-Control-Allow-Origin': allowedOrigins[0] } : {}),
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
    const reply = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });

    const mobile = await mobileRoutes(request, env);
    if (mobile) return mobile;

    if (u.pathname === '/mobile') return Response.redirect(u.origin + '/mobile/', 302);
    if (u.pathname.startsWith('/mobile/')) {
      const assetUrl = new URL(request.url);
      assetUrl.pathname = assetUrl.pathname.slice('/mobile'.length);
      const response = env.ASSETS ? await env.ASSETS.fetch(new Request(assetUrl, request)) : assetResponse(assetUrl.pathname);
      const secured = new Response(response.body, response);
      secured.headers.set('Referrer-Policy', 'no-referrer');
      secured.headers.set('X-Content-Type-Options', 'nosniff');
      secured.headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'");
      return secured;
    }

    if (u.pathname === '/health') return reply({ ok: true });

    if (u.pathname === '/check') {
      if (origin && !originAllowed) return reply({ error: 'Origin denied' }, 403);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'GET') return reply({ error: 'Method' }, 405, cors);
      const link = u.searchParams.get('link');
      if (!uuid.test(link || '')) return reply({ error: 'Invalid link' }, 400, cors);
      const status = await checkLinkStatus(env.DB, link);
      return reply(status, 200, cors);
    }

    if (u.pathname === '/events') {
      if (!originAllowed) return reply({ error: 'Origin denied' }, 403);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
      if (request.method !== 'POST') return reply({ error: 'Method' }, 405, cors);
      if (Number(request.headers.get('content-length')) > 4096) return reply({ error: 'Too large' }, 413, cors);
      const raw = await request.text();
      if (raw.length > 4096) return reply({ error: 'Too large' }, 413, cors);
      let e;
      try { e = JSON.parse(raw); } catch { return reply({ error: 'JSON' }, 400, cors); }
      if (!e || typeof e !== 'object' || !uuid.test(e.link) || !uuid.test(e.session) || !Number.isInteger(e.seq) || e.seq < 0 || !['open', 'pulse', 'click'].includes(e.kind) || typeof e.proposal !== 'string' || typeof e.section !== 'string') {
        return reply({ error: 'Invalid event' }, 400, cors);
      }
      const status = await checkLinkStatus(env.DB, e.link);
      if (!status.active) return reply({ error: 'Link expired or revoked' }, 410, cors);
      const bounded = (value, max) => (Number.isFinite(Number(value)) ? Math.max(0, Math.min(max, Number(value))) : 0);
      const seconds = e.kind === 'pulse' ? bounded(e.seconds, 20) : 0;
      await env.DB.prepare('INSERT OR IGNORE INTO events(link,session,seq,proposal,section,kind,seconds,depth,target,device) VALUES(?,?,?,?,?,?,?,?,?,?)')
        .bind(e.link, e.session, e.seq, e.proposal.slice(0, 120), e.section.slice(0, 120), e.kind, seconds, bounded(e.depth, 100), String(e.target || '').slice(0, 160), String(e.device || '').slice(0, 30))
        .run();
      return reply({ ok: true }, 200, cors);
    }

    if (request.method !== 'GET' || u.pathname !== '/stats') return reply({ error: 'Not found' }, 404);
    if (!env.ADMIN_TOKEN || request.headers.get('authorization') !== `Bearer ${env.ADMIN_TOKEN}`) return reply({ error: 'Unauthorized' }, 401);
    const link = u.searchParams.get('link');
    if (!uuid.test(link || '')) return reply({ error: 'Invalid link' }, 400);
    const days = Number(u.searchParams.get('days') || 30);
    if (![7, 30, 90].includes(days)) return reply({ error: 'Invalid range' }, 400);
    return reply(await statistics(env.DB, link, days));
  },
};

export default {
  async fetch(request, env) {
    try {
      return await handler.fetch(request, env);
    } catch {
      return Response.json({ error: 'Tracking database unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
  },
};
