import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';

const QUICK = [
  { href: '/', label: 'Home' },
  { href: '/insurance', label: 'Insurance' },
  { href: '/loans', label: 'Loans' },
  { href: '/apply', label: 'Apply Now' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const LEGAL = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-white font-bold">W</span>
            <span className="text-lg font-semibold text-white">Wecare Finserv</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Your trusted partner for insurance and loan solutions across India. Expert guidance, multiple banking partners, end-to-end support.
          </p>
          <div className="flex gap-3 mt-5">
            <a href={SITE.social.facebook} aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-brand-600 transition"><Facebook size={16} /></a>
            <a href={SITE.social.instagram} aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-brand-600 transition"><Instagram size={16} /></a>
            <a href={SITE.social.linkedin} aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-brand-600 transition"><Linkedin size={16} /></a>
            <a href={SITE.social.twitter} aria-label="Twitter" className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 hover:bg-brand-600 transition"><Twitter size={16} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {QUICK.map((q) => (
              <li key={q.href}><Link href={q.href} className="text-slate-400 hover:text-white transition">{q.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Legal</h4>
          <ul className="space-y-2 text-sm">
            {LEGAL.map((q) => (
              <li key={q.href}><Link href={q.href} className="text-slate-400 hover:text-white transition">{q.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-brand-400 flex-shrink-0" /><span>{SITE.address.street}, {SITE.address.city}, {SITE.address.state} {SITE.address.pincode}</span></li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-brand-400" /><a href={`tel:${SITE.phone}`} className="hover:text-white">{SITE.phone}</a></li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-brand-400" /><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></li>
            <li className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" className="flex-shrink-0"><path d="M20.5 3.5A11 11 0 003.7 17.4L2 22l4.7-1.6A11 11 0 1020.5 3.5zM12 20a8 8 0 01-4-1l-3 1 1-2.9A8 8 0 1112 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.2.2-.4 0-1.3-.6-2.2-1.1-3-2.5-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.7-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.1 2.1 3.2 5 4.4 1.5.6 2 .6 2.8.5.4 0 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z" /></svg>
              <a href={`https://wa.me/${SITE.whatsapp}`} className="hover:text-white">+{SITE.whatsapp}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
          <p>Insurance is the subject matter of solicitation. Loan disbursal is at sole discretion of lending partners.</p>
        </div>
      </div>
    </footer>
  );
}
