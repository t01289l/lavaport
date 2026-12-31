import { getNodes } from '@/lib/status';
export async function GET(_, { params }) {
  const { id, type } = await params, t = type.toLowerCase();
  const n = (await getNodes()).find(x => x['unique-id'] === id);
  const values = n && { status: n.online ? 'online' : 'offline', players: `${n.playing}/${n.players}`, load: `${Math.round(n.load * 100)}%`, ping: `${n.ping} ms`, uptime: `${n.uptime}%` };
  if (!values?.[t]) return new Response('Not found', { status: 404 });
  const v = n.online || t === 'status' || t === 'uptime' ? values[t] : 'n/a', a = t.length * 7 + 16, b = v.length * 7 + 16;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${a + b}" height="22"><rect width="${a}" height="22" fill="#2b1b2e"/><rect x="${a}" width="${b}" height="22" fill="${n.online ? '#17804c' : '#c93c41'}"/><g fill="#fff" font-family="Open Sans,Verdana,sans-serif" font-size="11" text-anchor="middle"><text x="${a / 2}" y="15">${t}</text><text x="${a + b / 2}" y="15">${v}</text></g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 's-maxage=300', 'Access-Control-Allow-Origin': '*' } });
}
export const dynamic = 'force-dynamic', maxDuration = 30;
