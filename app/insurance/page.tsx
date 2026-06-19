import type { Metadata } from 'next';
import InsuranceForm from '@/components/forms/InsuranceForm';
import { ShieldPlus, HeartPulse, BadgeCheck, Users, Clock, IndianRupee } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Health & Mediclaim Insurance — Get Free Quote',
  description: 'Compare Mediclaim and Health Insurance plans from top insurers. Cashless treatment at 10,000+ hospitals. Get a personalised quote in minutes.',
  alternates: { canonical: '/insurance' },
};

const BENEFITS = [
  { icon: HeartPulse, title: 'Cashless Treatment', body: 'Network of 10,000+ hospitals across India.' },
  { icon: Users, title: 'Family Floater', body: 'Cover yourself, spouse, kids and parents under one policy.' },
  { icon: BadgeCheck, title: 'No-Claim Bonus', body: 'Sum insured grows up to 200% with every claim-free year.' },
  { icon: Clock, title: '24x7 Support', body: 'Claim assistance and renewal reminders, always.' },
  { icon: IndianRupee, title: 'Tax Benefits', body: 'Save up to ₹75,000 under Section 80D.' },
  { icon: ShieldPlus, title: 'Critical Illness Add-On', body: 'Lump-sum payout on diagnosis of major illnesses.' },
];

export default function InsurancePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-emerald-50 via-white to-brand-50 section-pad">
        <div className="container-x max-w-3xl text-center">
          <span className="eyebrow">Insurance</span>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">Health &amp; Mediclaim insurance, tailored to you</h1>
          <p className="mt-4 text-slate-600">Get a personalised quote from the top insurers in India — completely free.</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-semibold">Why insure with us?</h2>
            <p className="mt-3 text-slate-600">We compare 15+ insurers to find the right fit for your family, lifestyle, and budget — and handle the entire claim process for you.</p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {BENEFITS.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-50 text-accent-700 flex-shrink-0"><Icon size={18} /></div>
                  <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="text-sm text-slate-600">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-5">Get your free insurance quote</h2>
            <InsuranceForm />
          </div>
        </div>
      </section>
    </>
  );
}
