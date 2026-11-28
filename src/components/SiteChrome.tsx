'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './Icon';

const links = [
  { href: '/', label: 'Discover', icon: 'home' as const },
  { href: '/search', label: 'Search', icon: 'search' as const },
  { href: '/projects', label: 'Projects', icon: 'book' as const }
];

export function SiteHeader({ back = false }: { back?: boolean }) {
  return <header className="site-header"><div className="header-inner">
    {back && <Link href="/" aria-label="Back to discovery" className="back-link"><Icon name="arrow" /></Link>}
    <Link href="/" className="wordmark" aria-label="Flâneur home">Flâneur</Link>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map((link) => <NavLink key={link.href} {...link} />)}</nav>
  </div></header>;
}

function NavLink({ href, label, icon }: (typeof links)[number]) {
  const path = usePathname();
  const active = href === '/' ? path === '/' : path.startsWith(href);
  return <Link href={href} className={active ? 'nav-link active' : 'nav-link'} aria-current={active ? 'page' : undefined}><Icon name={icon} /><span>{label}</span></Link>;
}

export function BottomNav() {
  return <nav className="bottom-nav" aria-label="Main navigation">{links.map((link) => <NavLink key={link.href} {...link} />)}</nav>;
}
