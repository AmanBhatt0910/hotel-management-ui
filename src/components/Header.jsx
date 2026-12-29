'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { site } from '@/lib/site';

const links = [
  ['/rooms', 'Rooms'],
  ['/restaurant', 'Restaurant'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="logo" aria-label={`${site.name}, home`}>
          <Image src="/logo.png" alt="" width={404} height={320} priority sizes="90px" />
        </Link>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="header-call" aria-label={`Call ${site.phones[0].label}`} href={`tel:${site.phones[0].tel}`}>
          <Phone size={18} aria-hidden /> <span>{site.phones[0].label}</span>
        </a>
        <Link href="/booking" className="btn">Book a room</Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
    </header>
  );
}
