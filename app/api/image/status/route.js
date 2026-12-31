import { getNodes, stats } from '@/lib/status';
import { board } from '@/lib/og';
export async function GET() { const n = await getNodes(); return board(n, stats(n)); }
export const dynamic = 'force-dynamic', maxDuration = 30;
