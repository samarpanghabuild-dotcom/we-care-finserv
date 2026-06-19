import type { Metadata } from 'next';
import LoanForm from '@/components/forms/LoanForm';
import { Wallet, Briefcase, Car, Truck, CarFront, BadgePercent, Zap, FileCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Personal, Business, Car & Vehicle Loans — Apply Online',
  description: 'Apply for Personal Loan, Business Loan, Car Loan, Vehicle Loan and Used Car Loan. Competitive interest rates from 25+ banking partners.',
  alternates: { canonical: '/loans' },
};

const LOAN_TYPES = [
  { icon: Wallet, title: 'Personal Loan', body: 'Up to ₹40L for any purpose — wedding, travel, medical, home renovation.' },
  { icon: Briefcase, title: 'Business Loan', body: 'Working capital, equipment finance and SME expansion loans.' },
  { icon: Car, title: 'Car Loan', body: 'New car financing up to 90% of on-road price at the best rates.' },
  { icon: Truck, title: 'Vehicle Loan', body: 'Two-wheeler &amp; commercial vehicle finance with fast approvals.' },
  { icon: CarFront, title: 'Used Car Loan', body: 'Pre-owned car loans with valuation-based eligibility.' },
];

const STEPS = [
  { icon: FileCheck, title: 'Apply Online', body: 'Fill the form in 2 minutes.' },
  { icon: BadgePercent, title: 'Compare Offers', body: 'We negotiate rates from 25+ banks.' },
  { icon: Zap, title: 'Get Disbursed', body: 'Money in your account in 24-48 hours.' },
];

export default function LoansPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 via-white to-emerald-50 section-pad">
        <div className="container-x max-w-3xl text-center">
          <span className="eyebrow">Loans</span>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">Loans for every life goal</h1>
          <p className="mt-4 text-slate-600">From a personal need to a business expansion or a new car — we get you the lowest rate, the fastest disbursal.</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LOAN_TYPES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700 mb-4"><Icon size={22} /></div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-sm text-slate-600 mt-1.5" dangerouslySetInnerHTML={{ __html: body }} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-slate-50">
        <div className="container-x">
          <h2 className="text-3xl font-semibold text-center max-w-2xl mx-auto">How it works</h2>
          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <div key={title} className="card p-6">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-brand-600 text-white grid place-items-center font-semibold">{i + 1}</div>
                  <Icon size={20} className="text-accent-600" />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="text-sm text-slate-600 mt-1">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Apply Now</span>
            <h2 className="text-3xl sm:text-4xl font-semibold">Submit your loan application</h2>
          </div>
          <LoanForm />
        </div>
      </section>
    </>
  );
}
