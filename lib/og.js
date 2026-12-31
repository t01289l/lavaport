import { ImageResponse } from 'next/og';
import { Activity, Users, Cpu, Timer, MemoryStick, Lock, LockOpen, Server, CircleCheck, CircleX, Play, Clock } from 'lucide';

const font = async weight => ({ name: 'Open Sans', weight, data: await (await fetch(`https://cdn.jsdelivr.net/npm/@fontsource/open-sans@5.1.0/files/open-sans-latin-${weight}-normal.woff`)).arrayBuffer() });
export const Icon = ({ i, size = 22, color = '#ff8a3d' }) => {
  const kids = typeof i[0] === 'string' ? i[2] : i;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{kids.map(([Tag, a], k) => <Tag key={k} {...a} />)}</svg>;
};
const Row = ({ children, style }) => <div style={{ display: 'flex', alignItems: 'center', gap: 10, ...style }}>{children}</div>;
const State = ({ n, size }) => <Icon i={n.online ? CircleCheck : CircleX} size={size} color={n.online ? '#3ddc84' : '#ff5d62'} />;
const Tile = ({ i, label, value }) => <div style={{ display: 'flex', flexDirection: 'column', width: 260, padding: 18, gap: 6, borderRadius: 16, background: '#2a1c2e' }}><Row style={{ color: '#bda7b8', fontSize: 18 }}><Icon i={i} />{label}</Row><div style={{ display: 'flex', fontSize: 34, fontWeight: 700 }}>{String(value)}</div></div>;
const Tiles = ({ items }) => <Row style={{ flexWrap: 'wrap', gap: 16 }}>{items.map(([i, label, value]) => <Tile key={label} i={i} label={label} value={value} />)}</Row>;

async function frame(title, sub, body, height = 630) {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#1a101c', color: '#fbf1f6', fontFamily: 'Open Sans' }}>
      <Row style={{ justifyContent: 'space-between', padding: '24px 36px', background: 'linear-gradient(100deg,#ff7a1a,#ff1f6b)' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', fontSize: 36, fontWeight: 700 }}>{title}</div><div style={{ display: 'flex', fontSize: 18 }}>{sub}</div></div>
        <Row style={{ fontSize: 26, fontWeight: 700 }}><Icon i={Activity} size={32} color="#fff" />LavaPort</Row>
      </Row>
      <div style={{ display: 'flex', flexDirection: 'column', padding: 36, gap: 20 }}>{body}<Row style={{ fontSize: 16, color: '#bda7b8' }}><Icon i={Clock} size={16} />{`Updated ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`}</Row></div>
    </div>,
    { width: 1200, height, fonts: await Promise.all([font(400), font(700)]), headers: { 'Cache-Control': 'public, max-age=300, s-maxage=300' } });
}

export const nodeCard = (n, sub) => frame(`${n.host}:${n.port}`, sub || `Hosted by ${n.by}`, <>
  <Row style={{ fontSize: 24, gap: 28 }}><Row><State n={n} size={28} />{n.online ? 'Online' : 'Offline'}</Row><Row><Icon i={n.secure ? Lock : LockOpen} />{n.secure ? 'SSL' : 'No SSL'}</Row><Row><Icon i={Server} />{n.software ? `Version ${n.software}` : 'Version unknown'}</Row></Row>
  <Tiles items={[[Users, 'Players', n.players], [Play, 'Playing', n.playing], [Cpu, 'CPU load', `${Math.round(n.load * 100)}%`], [Timer, 'Ping', `${n.ping} ms`], [Activity, 'Uptime', `${n.uptime}%`], [MemoryStick, 'Memory', `${n.memory} MB`], [Clock, 'Running', `${n.hours} h`]]} />
  <Row style={{ gap: 5, height: 40 }}>{[...n.history].map((c, k) => <div key={k} style={{ width: 23, height: 40, borderRadius: 4, background: c === '1' ? '#3ddc84' : '#ff5d62' }} />)}</Row>
</>);

export const summary = s => frame('Network summary', 'All tracked Lavalink nodes', <Tiles items={[[Server, 'Nodes', s.total], [CircleCheck, 'Online', s.online], [CircleX, 'Offline', s.total - s.online], [Lock, 'Online with SSL', s.ssl], [Users, 'Players', s.players], [Play, 'Playing', s.playing]]} />);

export const board = (nodes, s) => frame('Node status', `${s.online} of ${s.total} online, ${s.players} players`, <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
  {nodes.map(n => <Row key={n['unique-id']} style={{ fontSize: 18, padding: '8px 14px', borderRadius: 10, background: '#2a1c2e' }}>
    <State n={n} /><div style={{ display: 'flex', width: 470 }}>{`${n.host}:${n.port}`}</div>
    <Icon i={n.secure ? Lock : LockOpen} size={18} />
    {[[Users, n.players], [Cpu, `${Math.round(n.load * 100)}%`], [Timer, `${n.ping} ms`], [Activity, `${n.uptime}%`]].map(([i, v], k) => <Row key={k} style={{ width: 135, marginLeft: 8 }}><Icon i={i} size={18} />{String(v)}</Row>)}
  </Row>)}
</div>, 230 + nodes.length * 52);
