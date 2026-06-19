'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/insurance', label: 'Insurance' },
  { href: '/loans', label: 'Loans' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/90 backdrop-blur transition-shadow ${
        scrolled ? 'shadow-soft border-b border-slate-100' : ''
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-accent-600 text-white font-bold">
            W
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Wecare<span className="text-brand-600">.</span>Finserv
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-slate-700 hover:text-brand-700 transition">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:${SITE.phone}`} className="hidden lg:inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-brand-700">
            <Phone size={16} className="text-accent-600" /> {SITE.phone}
          </a>
          <Link href="/apply" className="btn-primary text-sm py-2.5 px-4">Apply Now</Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-slate-100"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="container-x py-3 flex flex-col gap-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                {n.label}
              </Link>
            ))}
            <Link href="/apply" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
