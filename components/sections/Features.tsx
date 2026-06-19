import { Zap, Users, Building2, LifeBuoy } from 'lucide-react';

const FEATURES = [
  { icon: Zap, title: 'Fast Processing', body: 'Loan and insurance approvals in record time with our digital-first process.' },
  { icon: Users, title: 'Expert Guidance', body: 'Certified advisors help you choose the right product for your needs.' },
  { icon: Building2, title: 'Multiple Banking Partners', body: '25+ banks and insurers — we compare so you get the best deal.' },
  { icon: LifeBuoy, title: 'End-to-End Support', body: 'From application to disbursal or claim settlement, we handle everything.' },
];

export default function Features() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <div key={title} className="card p-6 hover:shadow-card hover:-translate-y-1 transition">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700 mb-4">
              <Icon size={22} />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1.5">{title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
