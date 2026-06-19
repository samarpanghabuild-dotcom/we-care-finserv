import type { Metadata } from 'next';
import LeadForm from '@/components/forms/LeadForm';

export const metadata: Metadata = {
  title: 'Apply Now — Free Insurance & Loan Consultation',
  description: 'Apply for insurance or a loan with Wecare Finserv. Free expert consultation, no obligation.',
  alternates: { canonical: '/apply' },
};

export default function ApplyPage() {
  return (
    <section className="section-pad bg-slate-50 min-h-[calc(100vh-200px)]">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="eyebrow">Apply</span>
          <h1 className="text-4xl sm:text-5xl font-semibold">Get a free consultation in 10 minutes</h1>
          <p className="mt-3 text-slate-600">Fill the form below — our advisor will reach out with personalised insurance and loan options.</p>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
