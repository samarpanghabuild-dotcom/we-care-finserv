import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    role: 'Business Owner, Mumbai',
    body: 'Got my ₹25L business loan approved in just 3 days. The team handled every document and follow-up. Highly recommended.',
    initials: 'RK',
    tint: 'from-brand-500 to-brand-700',
  },
  {
    name: 'Priya Sharma',
    role: 'Software Engineer, Bengaluru',
    body: 'Bought a comprehensive family health cover that fit my budget. The advisor explained every clause patiently.',
    initials: 'PS',
    tint: 'from-emerald-500 to-emerald-700',
  },
  {
    name: 'Amit Verma',
    role: 'Doctor, Delhi',
    body: 'Used car loan at a great rate. Disbursal in 48 hours. Smooth experience from start to finish.',
    initials: 'AV',
    tint: 'from-violet-500 to-violet-700',
  },
  {
    name: 'Sneha Iyer',
    role: 'Teacher, Chennai',
    body: 'My personal loan was rejected by two banks before Wecare got it approved. They really know which lender suits which profile.',
    initials: 'SI',
    tint: 'from-amber-500 to-amber-700',
  },
  {
    name: 'Vikram Singh',
    role: 'Restaurant Owner, Pune',
    body: 'Their mediclaim recommendation saved my family ₹4 lakh during a hospitalisation last year. Genuine, honest advice.',
    initials: 'VS',
    tint: 'from-rose-500 to-rose-700',
  },
];

export default function Testimonials() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-semibold">Loved by individuals &amp; businesses across India</h2>
        </div>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`card p-6 ${i === 2 ? 'lg:row-span-1' : ''}`}>
              <div className="flex items-center gap-1 mb-3 text-amber-400">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 leading-relaxed">&ldquo;{t.body}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <div className={`h-10 w-10 rounded-full grid place-items-center text-white font-semibold bg-gradient-to-br ${t.tint}`}>{t.initials}</div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
