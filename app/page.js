'use client';
import { useNodes, Card } from './ui';
export default function Home() {
  const { nodes, error } = useNodes();
  if (!nodes) return <p>{error ? 'Could not load nodes. Retrying in 30 seconds.' : 'Checking nodes. This can take a few seconds.'}</p>;
  const up = nodes.filter(n => n.online);
  return <><h1>Free Lavalink nodes and their live status</h1>
    <p className="dim">{up.length} of {nodes.length} online, {up.reduce((s, n) => s + n.players, 0)} players connected.</p>
    {up[0] ? <><h2>Suggested node</h2><div className="best"><Card n={up[0]} /></div><h2>Next best</h2><div className="grid">{up.slice(1, 5).map((n, i) => <Card key={n['unique-id']} n={n} i={i} />)}</div></> : <p>No node is online right now.</p>}</>;
}
