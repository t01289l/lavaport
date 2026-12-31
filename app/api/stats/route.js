import { getNodes, stats, json } from '@/lib/status';
export const GET = async () => json(stats(await getNodes()));
export const dynamic = 'force-dynamic', maxDuration = 30;
