import Link from 'next/link';
import { ShieldPlus, HeartPulse, Wallet, Briefcase, Car, Truck, CarFront, ArrowRight, type LucideIcon } from 'lucide-react';
import { SERVICES } from '@/lib/siteConfig';

const ICONS: Record<string, LucideIcon> = {
  shield: ShieldPlus,
  'heart-pulse': HeartPulse,
  wallet: Wallet,
  briefcase: Briefcase,
  car: Car,
  truck: Truck,
  'car-front': CarFront,
};

export default function Services() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-semibold">A complete suite of insurance &amp; loan products</h2>
          <p className="mt-3 text-slate-600">Whatever your need — protection, expansion, or a new vehicle — we have a tailored solution.</p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon] || ShieldPlus;
            const isInsurance = s.category === 'insurance';
            const tint = isInsurance ? 'from-emerald-500/10 to-emerald-600/0 text-accent-700 ring-emerald-100' : 'from-brand-500/10 to-brand-600/0 text-brand-700 ring-brand-100';
            return (
              <Link
                key={s.slug}
                href={isInsurance ? '/insurance' : '/loans'}
                className="card p-6 hover:shadow-card hover:-translate-y-1 transition group"
              >
                <div className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${tint} ring-1 mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-semibold text-lg text-slate-900">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700 group-hover:gap-2 transition-all">
                  Know more <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
