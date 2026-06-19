import type { Metadata } from 'next';
import { Target, Sparkles, Users } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Wecare Finserv — Trusted Financial Advisors',
  description: 'Wecare Finserv is a leading insurance and loan consultancy in India with 25+ banking partners and a track record of ₹500Cr+ disbursed.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <section className="section-pad bg-gradient-to-br from-brand-50 via-white to-emerald-50">
        <div className="container-x max-w-3xl">
          <span className="eyebrow">About Us</span>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">We help India borrow smart and insure right.</h1>
          <p className="mt-5 text-slate-600 text-lg">
            Wecare Finserv is a leading insurance and loan consultancy based in India. We work with 25+ banking and insurance partners
            to bring you the best products at the best prices — with senior advisors handling every step.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid md:grid-cols-3 gap-6">
          <div className="card p-6">
            <Target className="text-brand-700 mb-3" />
            <h3 className="font-semibold text-lg">Our Mission</h3>
            <p className="text-sm text-slate-600 mt-2">Make financial services simple, transparent and fast for every Indian household and business.</p>
          </div>
          <div className="card p-6">
            <Sparkles className="text-accent-600 mb-3" />
            <h3 className="font-semibold text-lg">Our Promise</h3>
            <p className="text-sm text-slate-600 mt-2">No upfront fees, no hidden charges, no pushy sales. Just honest advice from senior consultants.</p>
          </div>
          <div className="card p-6">
            <Users className="text-brand-700 mb-3" />
            <h3 className="font-semibold text-lg">Our Team</h3>
            <p className="text-sm text-slate-600 mt-2">Certified advisors with 10+ years of banking and insurance experience, backed by a 24x7 support team.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {[
            { stat: '25+', label: 'Banking Partners' },
            { stat: '10K+', label: 'Happy Customers' },
            { stat: '₹500Cr+', label: 'Loans Disbursed' },
            { stat: '4.8/5', label: 'Customer Rating' },
          ].map((s) => (
            <div key={s.label} className="card p-6">
              <p className="text-3xl font-bold gradient-text">{s.stat}</p>
              <p className="text-sm text-slate-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white text-center">
        <div className="container-x max-w-2xl">
          <h2 className="text-3xl font-semibold">Ready to get started?</h2>
          <p className="mt-3 text-slate-600">Our advisors will reach out within 10 minutes of your enquiry.</p>
          <Link href="/apply" className="btn-primary mt-6 mx-auto inline-flex">Get Free Consultation</Link>
        </div>
      </section>
    </>
  );
}
