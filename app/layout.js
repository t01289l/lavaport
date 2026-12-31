import { Open_Sans } from 'next/font/google';
import Link from 'next/link';
import { House, Server, Code } from 'lucide-react';
import './globals.css';
const sans = Open_Sans({ subsets: ['latin'] });
export const metadata = { title: 'LavaPort: free Lavalink node status', icons: { icon: '/logo-mark.svg' } };
export default function Layout({ children }) {
  return <html lang="en"><body className={sans.className}>
    <header><Link href="/" className="brand"><img src="/logo-mark.svg" alt="" width="36" height="36" />LavaPort</Link>
      <nav>{[['/', House, 'Home'], ['/nodes', Server, 'Nodes'], ['/docs', Code, 'API']].map(([h, I, t]) => <Link key={h} href={h}><I size={18} />{t}</Link>)}</nav></header>
    <main>{children}</main></body></html>;
}
