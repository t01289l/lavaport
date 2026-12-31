import { getNodes, stats } from '@/lib/status';
import { nodeCard } from '@/lib/og';
export async function GET() { return nodeCard((await getNodes())[0], 'Suggested node right now'); }
export const dynamic = 'force-dynamic', maxDuration = 30;
