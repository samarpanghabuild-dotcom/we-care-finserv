import { CheckCircle2 } from 'lucide-react';

const ITEMS = [
  { title: 'Quick Approvals', body: 'Pre-approved offers and same-day disbursal for eligible profiles.' },
  { title: 'Trusted Advisors', body: 'Senior consultants with 10+ years of banking and insurance experience.' },
  { title: 'Competitive Rates', body: 'Negotiated interest rates and premiums you won&apos;t find directly.' },
  { title: 'Hassle-Free Documentation', body: 'Doorstep pickup, digital signing, zero paperwork stress.' },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow">Why choose us</span>
          <h2 className="text-3xl sm:text-4xl font-semibold">Built for trust. Designed for speed.</h2>
          <p className="mt-3 text-slate-600 max-w-lg">
            Over a decade of financial services experience helping individuals and businesses find the right products at the right price.
          </p>
          <div className="mt-7 grid sm:grid-cols-2 gap-5">
            {ITEMS.map((i) => (
              <div key={i.title} className="flex gap-3">
                <CheckCircle2 className="text-accent-600 mt-0.5 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-semibold text-slate-900">{i.title}</h3>
                  <p className="text-sm text-slate-600 mt-1" dangerouslySetInnerHTML={{ __html: i.body }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { stat: '25+', label: 'Banking Partners' },
            { stat: '10K+', label: 'Happy Customers' },
            { stat: '₹500Cr+', label: 'Loans Disbursed' },
            { stat: '4.8/5', label: 'Customer Rating' },
          ].map((s) => (
            <div key={s.label} className="card p-6 text-center">
              <p className="text-3xl font-bold gradient-text">{s.stat}</p>
              <p className="text-sm text-slate-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
