import list from '@/nodes.json';
const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env;
let memory = {}, cache, at = 0;

async function redis(cmd) {
  if (!url) return null;
  try { return (await (await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: 'no-store' })).json()).result; } catch { return null; }
}

async function check(n) {
  const id = `${n.host.replace(/\./g, '-')}-${n.port}`, start = Date.now();
  const out = { 'unique-id': id, identifier: n.identifier || id, host: n.host, port: n.port, password: n.password, secure: n.secure, version: 'v4', by: n.by, online: false, players: 0, playing: 0, load: 0, memory: 0, hours: 0, ping: 0, software: '' };
  const get = p => fetch(`${n.secure ? 'https' : 'http'}://${n.host}:${n.port}${p}`, { headers: { Authorization: n.password }, signal: AbortSignal.timeout(6000), cache: 'no-store' });
  try {
    const res = await get('/v4/stats');
    if (!res.ok) throw 0;
    const s = await res.json();
    Object.assign(out, { online: true, ping: Date.now() - start, players: s.players || 0, playing: s.playingPlayers || 0, load: s.cpu?.systemLoad || 0, memory: Math.round((s.memory?.used || 0) / 1048576), hours: Math.floor((s.uptime || 0) / 3600000) });
    try { const v = await get('/version'); if (v.ok) out.software = (await v.text()).slice(0, 24); } catch {}
  } catch {}
  return out;
}

export const score = n => n.uptime * 10 - Math.min(n.players, 500) / 5 - n.load * 50;

async function run() {
  const nodes = await Promise.all(list.map(check));
  const saved = await redis(['GET', 'lavaport']);
  const store = saved ? JSON.parse(saved) : memory;
  const add = !store.t || Date.now() - store.t > 55000;
  store.h ||= {};
  for (const n of nodes) {
    const id = n['unique-id'];
    if (add) store.h[id] = ((store.h[id] || '') + (n.online ? 1 : 0)).slice(-288);
    n.history = (store.h[id] || '').slice(-40);
    const h = store.h[id] || '';
    n.uptime = h ? +(100 * (h.split('1').length - 1) / h.length).toFixed(1) : 0;
  }
  if (add) { store.t = Date.now(); memory = store; await redis(['SET', 'lavaport', JSON.stringify(store)]); }
  return nodes.sort((a, b) => b.online - a.online || score(b) - score(a));
}

export function getNodes() {
  if (!cache || Date.now() - at > 60000) { at = Date.now(); cache = run(); }
  return cache;
}
export const stats = nodes => { const up = nodes.filter(n => n.online); return { total: nodes.length, online: up.length, players: up.reduce((s, n) => s + n.players, 0), playing: up.reduce((s, n) => s + n.playing, 0), ssl: up.filter(n => n.secure).length }; };
export const json = (d, status = 200) => Response.json(d, { status, headers: { 'Cache-Control': status == 200 ? 's-maxage=30, stale-while-revalidate=30' : 'no-store' } });
