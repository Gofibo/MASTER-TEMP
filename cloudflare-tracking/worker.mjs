const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const handler = {
 async fetch(request, env) {
  const u = new URL(request.url);
  const origin = request.headers.get('origin');
  const cors = {'Access-Control-Allow-Origin':origin||env.SITE_ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'};
  const reply = (body,status=200,headers={}) => Response.json(body,{status,headers:{'Cache-Control':'no-store',...headers}});
  if (u.pathname === '/health') return reply({ok:true});
  if (u.pathname === '/events') {
   if (!String(env.SITE_ORIGIN||'').split(',').map(x=>x.trim()).includes(origin)) return reply({error:'Origin denied'},403);
   if(request.method==='OPTIONS') return new Response(null,{status:204,headers:cors});
   if(request.method!=='POST') return reply({error:'Method'},405,cors);
   if(Number(request.headers.get('content-length'))>4096)return reply({error:'Too large'},413,cors);
   const raw=await request.text(); if(raw.length>4096)return reply({error:'Too large'},413,cors);
   let e;try{e=JSON.parse(raw);}catch{return reply({error:'JSON'},400,cors);}
   if(!e || typeof e!=='object' || !uuid.test(e.link)||!uuid.test(e.session)||!Number.isInteger(e.seq)||e.seq<0||!['open','pulse','click'].includes(e.kind)||typeof e.proposal!=='string'||typeof e.section!=='string')return reply({error:'Invalid event'},400,cors);
   const bounded=(value,max)=>Number.isFinite(Number(value))?Math.max(0,Math.min(max,Number(value))):0;
   const seconds=e.kind==='pulse'?bounded(e.seconds,20):0;
   await env.DB.prepare('INSERT OR IGNORE INTO events(link,session,seq,proposal,section,kind,seconds,depth,target,device) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(e.link,e.session,e.seq,e.proposal.slice(0,120),e.section.slice(0,120),e.kind,seconds,bounded(e.depth,100),String(e.target||'').slice(0,160),String(e.device||'').slice(0,30)).run();
   return reply({ok:true},200,cors);
  }
  if (request.method!=='GET'||u.pathname!=='/stats')return reply({error:'Not found'},404);
  if(!env.ADMIN_TOKEN || request.headers.get('authorization')!==`Bearer ${env.ADMIN_TOKEN}`)return reply({error:'Unauthorized'},401);
  const link=u.searchParams.get('link');if(!uuid.test(link||''))return reply({error:'Invalid link'},400);
  const days=Number(u.searchParams.get('days')||30);
  if(![7,30,90].includes(days))return reply({error:'Invalid range'},400);
  const since=new Date(Date.now()-days*86400000).toISOString();
  const sessions=await env.DB.prepare('SELECT session,MIN(created) firstSeen,MAX(created) lastSeen,SUM(seconds) seconds,MAX(depth) depth,MAX(device) device FROM events WHERE link=? AND created>=? GROUP BY session ORDER BY lastSeen DESC LIMIT 100').bind(link,since).all();
  const summary=await env.DB.prepare('SELECT COUNT(DISTINCT session) views,MIN(created) firstSeen,MAX(created) lastSeen,SUM(seconds) seconds,MAX(depth) depth FROM events WHERE link=? AND created>=?').bind(link,since).first();
  const sections=await env.DB.prepare('SELECT section,SUM(seconds) seconds,MAX(depth) depth FROM events WHERE link=? AND created>=? GROUP BY section ORDER BY seconds DESC').bind(link,since).all();
  const clicks=await env.DB.prepare("SELECT target,COUNT(*) count FROM events WHERE link=? AND created>=? AND kind='click' GROUP BY target ORDER BY count DESC").bind(link,since).all();
  return reply({summary,sessions:sessions.results,sections:sections.results,clicks:clicks.results});
 }
};

export default { async fetch(request,env) { try { return await handler.fetch(request,env); } catch { return Response.json({error:'Tracking database unavailable'},{status:503,headers:{'Cache-Control':'no-store'}}); } } };
