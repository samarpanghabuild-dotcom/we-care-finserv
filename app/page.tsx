import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Services from '@/components/sections/Services';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import PdfMagnet from '@/components/sections/PdfMagnet';
import LeadForm from '@/components/forms/LeadForm';

export const metadata: Metadata = {
  title: 'Wecare Finserv — Insurance & Loan Solutions in India',
  description: 'Get expert assistance for Mediclaim Insurance, Personal Loans, Business Loans, Car Loans and Vehicle Finance. Free consultation in 10 minutes.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Services />
      <WhyChooseUs />

      <section id="lead-form" className="section-pad bg-slate-50">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Get Started</span>
            <h2 className="text-3xl sm:text-4xl font-semibold">Free expert consultation in minutes</h2>
            <p className="mt-3 text-slate-600">Tell us a little about yourself — our advisor will get in touch with personalised options.</p>
          </div>
          <LeadForm />
        </div>
      </section>

      <Testimonials />
      <PdfMagnet />
      <FAQ />
    </>
  );
}
