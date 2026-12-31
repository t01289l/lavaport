'use client';
import { useEffect, useState } from 'react';
import { Activity, Users, Cpu, Timer, Copy, Check, Image as Img, Lock, LockOpen } from 'lucide-react';

export function useNodes() {
  const [s, set] = useState({ nodes: null, error: false });
  useEffect(() => {
    const load = () => fetch('/api/nodes').then(r => r.ok ? r.json() : Promise.reject()).then(nodes => set({ nodes, error: false })).catch(() => set(o => ({ ...o, error: true })));
    load(); const t = setInterval(load, 30000); return () => clearInterval(t);
  }, []);
  return s;
}

export function Card({ n, i = 0 }) {
  const [done, setDone] = useState('');
  const copy = () => navigator.clipboard.writeText(JSON.stringify({ identifier: n.identifier, password: n.password, host: n.host, port: n.port, secure: n.secure }, null, 2)).then(() => setDone('Copied'), () => setDone('Copy failed'));
  return <article className="card" style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}>
    <div className="row"><h3>{n.host}:{n.port}</h3><b className={n.online ? 'up' : 'down'}>{n.online ? 'Online' : 'Offline'}</b></div>
    <div className="row dim">{n.secure ? <Lock size={15} /> : <LockOpen size={15} />}{n.secure ? 'SSL' : 'No SSL'}, hosted by {n.by}</div>
    <div className="row dim">{[[Activity, `${n.uptime}% uptime`], [Users, `${n.players} players`], [Cpu, `${Math.round(n.load * 100)}% CPU`], [Timer, `${n.ping} ms`]].map(([I, t]) => <span className="row" key={t}><I size={16} />{t}</span>)}</div>
    <div className="strip">{[...n.history].map((c, k) => <i key={k} className={c === '1' ? '' : 'z'} />)}</div>
    <div className="row"><button onClick={copy}>{done === 'Copied' ? <Check size={16} /> : <Copy size={16} />}{done || 'Copy config'}</button><a className="btn" href={`/api/image/node/${n['unique-id']}`} target="_blank"><Img size={16} />Image card</a></div>
  </article>;
}
