'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users, Award } from 'lucide-react';
import { SITE } from '@/lib/siteConfig';

export default function Hero() {
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappPrefill)}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-emerald-50">
      <div aria-hidden className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-200 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-emerald-200 blur-3xl" />
      </div>

      <div className="container-x relative grid gap-10 lg:grid-cols-2 items-center py-16 sm:py-20 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="eyebrow">India&apos;s Trusted Finance Partner</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Get the right <span className="gradient-text">Insurance &amp; Loan</span> solutions in minutes
          </h1>
          <p className="mt-5 text-lg text-slate-600 max-w-xl">
            Expert assistance for Health Insurance, Personal Loans, Business Loans, Car Loans &amp; Vehicle Finance — with multiple banking partners and end-to-end support.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/apply" className="btn-primary">Apply for Loan</Link>
            <Link href="/insurance" className="btn-accent">Get Insurance Quote</Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366"><path d="M20.5 3.5A11 11 0 003.7 17.4L2 22l4.7-1.6A11 11 0 1020.5 3.5z" /></svg>
              WhatsApp Now
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Zap, label: 'Fast Processing' },
              { icon: Users, label: 'Expert Guidance' },
              { icon: ShieldCheck, label: 'Multiple Partners' },
              { icon: Award, label: 'End-to-End Support' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-sm text-slate-700">
                <Icon size={18} className="text-accent-600" />
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="card p-2 lg:p-3 lg:ml-auto max-w-md w-full">
            <HeroFormPreview />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroFormPreview() {
  return (
    <div className="rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 text-white p-6 lg:p-7">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs uppercase tracking-widest text-brand-200">Free Consultation</p>
        <span className="text-[10px] bg-accent-500 px-2 py-0.5 rounded-full font-semibold">10 min response</span>
      </div>
      <h3 className="text-xl font-semibold leading-snug">Get a personalised quote from our experts</h3>
      <ul className="mt-4 space-y-2 text-sm text-brand-100">
        <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Lowest interest rates from 25+ banks</li>
        <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Cashless health cover at 10,000+ hospitals</li>
        <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Documentation handled end-to-end</li>
      </ul>
      <Link href="#lead-form" className="mt-5 inline-flex items-center justify-center w-full bg-white text-brand-700 rounded-lg py-2.5 font-semibold hover:bg-brand-50">
        Start free consultation
      </Link>
    </div>
  );
}
