import { getNodes, stats } from '@/lib/status';
import { nodeCard } from '@/lib/og';
export async function GET(_, { params }) { const { id } = await params; const n = (await getNodes()).find(x => x['unique-id'] === id); return n ? nodeCard(n) : new Response('Not found', { status: 404 }); }
export const dynamic = 'force-dynamic', maxDuration = 30;
