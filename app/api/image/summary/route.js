import { getNodes, stats } from '@/lib/status';
import { summary } from '@/lib/og';
export const GET = async () => summary(stats(await getNodes()));
export const dynamic = 'force-dynamic', maxDuration = 30;
