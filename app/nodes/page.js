'use client';
import { useState } from 'react';
import { useNodes, Card } from '../ui';
export default function Nodes() {
  const { nodes, error } = useNodes(); const [q, setQ] = useState(''); const [k, setK] = useState('all');
  const shown = nodes?.filter(n => (k === 'all' || n.secure === (k === 'ssl')) && n.host.includes(q.toLowerCase()));
  return <><h1>All nodes</h1>
    <div className="row"><input placeholder="Search host" aria-label="Search host" value={q} onChange={e => setQ(e.target.value)} />
      <select aria-label="Connection type" value={k} onChange={e => setK(e.target.value)}><option value="all">All nodes</option><option value="ssl">SSL</option><option value="nonssl">No SSL</option></select></div>
    {!shown ? <p>{error ? 'Could not load nodes.' : 'Checking nodes'}</p> : shown.length ? <div className="grid">{shown.map((n, i) => <Card key={n['unique-id']} n={n} i={i} />)}</div> : <p>No node matches. Clear the search.</p>}</>;
}
