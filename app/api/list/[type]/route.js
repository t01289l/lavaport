import { getNodes, json } from '@/lib/status';
export async function GET(_, { params }) {
  const { type } = await params;
  const keys = ['unique-id', 'identifier', 'host', 'port', 'password', 'secure', 'version'];
  return json((await getNodes()).filter(n => n.online && (type === 'all' || n.secure === (type === 'ssl'))).map(n => Object.fromEntries(keys.map(k => [k, n[k]]))));
}
export const dynamic = 'force-dynamic', maxDuration = 30;
