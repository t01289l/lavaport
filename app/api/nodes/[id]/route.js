import { getNodes, stats, json } from '@/lib/status';
export async function GET(_, { params }) { const { id } = await params; const n = (await getNodes()).find(x => x['unique-id'] === id); return n ? json(n) : json({ error: 'Unknown node id' }, 404); }
export const dynamic = 'force-dynamic', maxDuration = 30;
