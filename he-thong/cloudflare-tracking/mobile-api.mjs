import { statistics, linkList } from './statistics.mjs';

const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const cookieName = '__Host-proposal-mobile';
const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const digest = async (value) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))].map((x) => x.toString(16).padStart(2, '0')).join('');
const admin = (request, env) => Boolean(env.ADMIN_TOKEN) && request.headers.get('authorization') === `Bearer ${env.ADMIN_TOKEN}`;

async function readBody(request) {
  if (Number(request.headers.get('content-length')) > 512000) return null;
  const text = await request.text();
  if (text.length > 512000) return null;
  try { return JSON.parse(text); } catch { return null; }
}

function validLink(item) {
  if (!item || !UUID.test(item.id) || !item.proposalId || !item.name || typeof item.recipient !== 'string' || item.recipient.length > 200) return false;
  try {
    const u = new URL(item.url);
    if (u.protocol !== 'https:' || u.username || u.password) return false;
  } catch { return false; }
  if (!Number.isFinite(Date.parse(item.createdAt))) return false;
  if (item.sentAt && !Number.isFinite(Date.parse(item.sentAt))) return false;
  if (item.expiresAt !== undefined && item.expiresAt !== null && item.expiresAt !== '' && !Number.isFinite(Date.parse(item.expiresAt))) return false;
  if (item.revoked !== undefined && typeof item.revoked !== 'boolean' && item.revoked !== 0 && item.revoked !== 1) return false;
  return true;
}

async function migrateLinkColumns(DB) {
  for (const sql of [
    'ALTER TABLE links ADD COLUMN expires_at TEXT',
    'ALTER TABLE links ADD COLUMN revoked INTEGER NOT NULL DEFAULT 0',
  ]) {
    try {
      await DB.prepare(sql).bind().run();
    } catch (error) {
      if (!/duplicate column/i.test(String(error?.message || ''))) throw error;
    }
  }
}

async function upsertLinks(DB, links) {
  const runBatches = async () => {
    // Batches of <=50 statements keep older D1 limits compatible.
    for (let i = 0; i < links.length; i += 50) {
      await DB.batch(links.slice(i, i + 50).map((item) => DB.prepare(
        'INSERT INTO links(id,proposal,name,recipient,url,created,sent,expires_at,revoked) VALUES(?,?,?,?,?,?,?,?,?) ' +
        'ON CONFLICT(id) DO UPDATE SET name=excluded.name,recipient=excluded.recipient,url=excluded.url,sent=excluded.sent,expires_at=excluded.expires_at,revoked=excluded.revoked'
      ).bind(
        item.id,
        String(item.proposalId).slice(0, 120),
        String(item.name).slice(0, 200),
        item.recipient,
        item.url,
        item.createdAt,
        item.sentAt || null,
        item.expiresAt ? new Date(Date.parse(item.expiresAt)).toISOString() : null,
        item.revoked ? 1 : 0
      )));
    }
  };
  try {
    await runBatches();
  } catch (error) {
    if (!/no such column|has no column named/i.test(String(error?.message || ''))) throw error;
    await migrateLinkColumns(DB);
    await runBatches();
  }
}

async function pruneDeletedLinks(DB, links) {
  if (!links.length) {
    await DB.prepare('DELETE FROM links').bind().run();
    return;
  }
  const existing = (await DB.prepare('SELECT id FROM links').bind().all()).results || [];
  const keep = new Set(links.map((x) => x.id));
  const stale = existing.map((x) => x.id).filter((id) => !keep.has(id));
  for (let i = 0; i < stale.length; i += 50) {
    await DB.batch(stale.slice(i, i + 50).map((id) => DB.prepare('DELETE FROM links WHERE id=?').bind(id)));
  }
}

export async function mobileRoutes(request, env) {
  const u = new URL(request.url);
  const now = Date.now();
  if (u.pathname === '/links' && request.method === 'POST') {
    if (!admin(request, env)) return json({ error: 'Unauthorized' }, 401);
    const body = await readBody(request);
    if (!Array.isArray(body?.links) || body.links.length > 1000 || !body.links.every(validLink)) {
      return json({ error: 'Invalid links' }, 400);
    }
    if (body.links.length) await upsertLinks(env.DB, body.links);
    await pruneDeletedLinks(env.DB, body.links);
    return json({ ok: true });
  }
  if (u.pathname === '/mobile/revoke' && request.method === 'POST') {
    if (!admin(request, env)) return json({ error: 'Unauthorized' }, 401);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM mobile_sessions').bind(),
      env.DB.prepare('DELETE FROM mobile_pairs').bind(),
    ]);
    return json({ ok: true });
  }
  if (u.pathname === '/mobile/pair' && request.method === 'POST') {
    if (!admin(request, env)) return json({ error: 'Unauthorized' }, 401);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM mobile_pairs WHERE expires<?').bind(now),
      env.DB.prepare('DELETE FROM mobile_sessions WHERE expires<?').bind(now),
    ]);
    const token = crypto.randomUUID() + crypto.randomUUID();
    const expires = now + 600000;
    await env.DB.prepare('INSERT INTO mobile_pairs(token,expires) VALUES(?,?)').bind(await digest(token), expires).run();
    return json({ url: u.origin + '/mobile/#pair=' + token, expires });
  }
  if (!u.pathname.startsWith('/mobile/api/')) return null;
  if (request.method !== 'GET' && request.headers.get('origin') !== u.origin) return json({ error: 'Origin denied' }, 403);
  if (u.pathname === '/mobile/api/session' && request.method === 'POST') {
    const body = await readBody(request);
    if (typeof body?.token !== 'string' || body.token.length > 200) return json({ error: 'Mã ghép nối không hợp lệ.' }, 400);
    const pair = await env.DB.prepare('DELETE FROM mobile_pairs WHERE token=? AND expires>? RETURNING token').bind(await digest(body.token), now).first();
    if (!pair) return json({ error: 'Mã ghép nối đã dùng hoặc hết hạn. Tạo mã mới từ desktop.' }, 401);
    const token = crypto.randomUUID() + crypto.randomUUID();
    await env.DB.prepare('INSERT INTO mobile_sessions(token,expires) VALUES(?,?)').bind(await digest(token), now + 30 * 86400000).run();
    return json({ ok: true }, 200, { 'Set-Cookie': `${cookieName}=${token}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=2592000` });
  }
  const raw = request.headers.get('cookie')?.split(';').map((x) => x.trim()).find((x) => x.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
  const token = raw && raw.length < 200 ? await digest(raw) : '';
  const session = token ? await env.DB.prepare('SELECT token FROM mobile_sessions WHERE token=? AND expires>?').bind(token, now).first() : null;
  if (!session) return json({ error: 'Kết nối điện thoại từ Cài đặt trên desktop để xem tracking.' }, 401);
  if (u.pathname === '/mobile/api/logout' && request.method === 'POST') {
    await env.DB.prepare('DELETE FROM mobile_sessions WHERE token=?').bind(token).run();
    return json({ ok: true }, 200, { 'Set-Cookie': `${cookieName}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0` });
  }
  if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
  const days = Number(u.searchParams.get('days') || 30);
  if (![7, 30, 90].includes(days)) return json({ error: 'Invalid range' }, 400);
  if (u.pathname === '/mobile/api/links') {
    const rows = await linkList(env.DB, days);
    return json({
      links: rows.map((row) => ({
        ...row,
        expiresAt: row.expires_at || null,
        revoked: Boolean(row.revoked),
      })),
    });
  }
  if (u.pathname === '/mobile/api/stats') {
    const link = u.searchParams.get('link');
    if (!UUID.test(link || '')) return json({ error: 'Invalid link' }, 400);
    if (!await env.DB.prepare('SELECT id FROM links WHERE id=?').bind(link).first()) return json({ error: 'Not found' }, 404);
    return json(await statistics(env.DB, link, days));
  }
  return json({ error: 'Not found' }, 404);
}
