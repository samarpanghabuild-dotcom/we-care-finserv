'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { q: 'What documents are required for a personal loan?', a: 'PAN, Aadhaar, latest 3 months bank statement, salary slips (for salaried) or last 2 years ITR (for self-employed), and address proof. Our advisor will share a custom checklist after a quick eligibility check.' },
  { q: 'How fast can I get a loan disbursed?', a: 'For salaried customers with strong credit, disbursal can happen in 24-48 hours. Business loans typically take 3-7 working days depending on documentation and lender.' },
  { q: 'What is the difference between mediclaim and health insurance?', a: 'Mediclaim covers hospitalisation expenses up to the sum insured. Health insurance is broader — it includes hospitalisation plus OPD, day-care procedures, critical illness benefits, and more. We help you pick what fits your profile.' },
  { q: 'Do I need to pay any fees upfront?', a: 'No. Our consultation is completely free. You only pay the lender or insurer&apos;s standard processing fee, which we&apos;ll disclose upfront before you proceed.' },
  { q: 'My CIBIL score is low. Can I still get a loan?', a: 'Yes — we work with NBFCs and lenders who specialise in lower-credit-score profiles. The rate may be higher, but we&apos;ll find you a workable option and help you build credit for the future.' },
  { q: 'Is my data safe with Wecare Finserv?', a: 'Absolutely. We use bank-grade encryption and never share your data without explicit consent. See our Privacy Policy for full details.' },
  { q: 'Can I get a loan against my used car?', a: 'Yes — used car loans up to 90% of car valuation are available. Eligibility depends on the car&apos;s age, condition, and your repayment capacity.' },
  { q: 'How does the claim settlement process work for health insurance?', a: 'For cashless treatment at network hospitals, the insurer settles directly with the hospital. For reimbursement claims, we help you compile and file documents so settlement happens within 7-30 days.' },
  { q: 'Can I top up an existing health insurance policy?', a: 'Yes, super top-up plans let you increase coverage at a much lower premium than buying a new base policy. We help you assess whether top-up or porting is the better option.' },
  { q: 'Do you charge a brokerage on insurance policies?', a: 'No — we are compensated by the insurer per IRDAI norms. There is zero additional cost to you over the published premium.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad bg-white">
      <div className="container-x max-w-4xl">
        <div className="text-center mb-10">
          <span className="eyebrow">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-semibold">Questions, answered</h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-slate-900">{f.q}</span>
                  <ChevronDown size={18} className={`text-slate-500 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 -mt-1 text-slate-600 text-sm leading-relaxed">{f.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
