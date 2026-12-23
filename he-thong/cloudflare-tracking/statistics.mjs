export async function statistics(DB,link,days=30) {
 const since=new Date(Date.now()-days*86400000).toISOString();
 const sessions=await DB.prepare('SELECT session,MIN(created) firstSeen,MAX(created) lastSeen,SUM(seconds) seconds,MAX(depth) depth,MAX(device) device FROM events WHERE link=? AND created>=? GROUP BY session ORDER BY lastSeen DESC LIMIT 100').bind(link,since).all();
 const summary=await DB.prepare('SELECT COUNT(DISTINCT session) views,MIN(created) firstSeen,MAX(created) lastSeen,SUM(seconds) seconds,MAX(depth) depth FROM events WHERE link=? AND created>=?').bind(link,since).first();
 const sections=await DB.prepare('SELECT section,SUM(seconds) seconds,MAX(depth) depth FROM events WHERE link=? AND created>=? GROUP BY section ORDER BY seconds DESC').bind(link,since).all();
 const clicks=await DB.prepare("SELECT target,COUNT(*) count FROM events WHERE link=? AND created>=? AND kind='click' GROUP BY target ORDER BY count DESC").bind(link,since).all();
 return {summary,sessions:sessions.results,sections:sections.results,clicks:clicks.results};
}
export async function linkList(DB,days) {
 const since=new Date(Date.now()-days*86400000).toISOString();
 return (await DB.prepare('SELECT l.*,COUNT(DISTINCT e.session) views,COALESCE(SUM(e.seconds),0) seconds,MAX(e.created) lastSeen,MAX(e.depth) depth FROM links l LEFT JOIN events e ON e.link=l.id AND e.created>=? GROUP BY l.id ORDER BY l.created DESC LIMIT 1000').bind(since).all()).results;
}
