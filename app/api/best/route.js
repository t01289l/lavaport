import { getNodes, stats, json } from '@/lib/status';
export async function GET() { const n = (await getNodes())[0]; return n?.online ? json(n) : json({ error: 'No node is online' }, 503); }
export const dynamic = 'force-dynamic', maxDuration = 30;
