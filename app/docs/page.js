const id = 'lavalink-jirayu-net-443';
const api = [['/SSL', 'Online SSL nodes'], ['/NonSSL', 'Online nodes without SSL'], ['/All', 'All online nodes'], ['/api/nodes', 'Every node with stats'], [`/api/nodes/${id}`, 'One node'], ['/api/best', 'Suggested node'], ['/api/stats', 'Network totals']];
const images = [['/api/image/summary', 'Network summary'], ['/api/image/best', 'Suggested node'], [`/api/image/node/${id}`, 'Single node card'], ['/api/image/status', 'All nodes']];
export default function Docs() {
  return <><h1>API</h1><p>Use these endpoints instead of scraping the pages.</p>
    {api.map(([u, t]) => <div key={u}><h3>{t}</h3><pre><a href={u}>{u}</a></pre></div>)}
    <h2>Badges</h2><pre>/&lt;unique-id&gt;/badge/Status, Players, Load, Ping or Uptime</pre>
    <div className="row">{['Status', 'Players', 'Load', 'Ping', 'Uptime'].map(t => <img key={t} src={`/${id}/badge/${t}`} alt={`${t} badge`} />)}</div>
    <h2>Image cards</h2><p>PNG, cached for 5 minutes.</p>
    {images.map(([u, t]) => <figure key={u}><figcaption>{t}: <a href={u}>{u}</a></figcaption><img className="shot" src={u} alt={t} loading="lazy" /></figure>)}</>;
}
