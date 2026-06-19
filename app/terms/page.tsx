import type { Metadata } from 'next';
import { SITE } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms of use for the Wecare Finserv website and consultancy services.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x max-w-3xl prose prose-slate">
        <h1>Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <p>By accessing or using the {SITE.legalName} website, you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use our site.</p>

        <h2>1. Our role</h2>
        <p>{SITE.legalName} acts as a financial advisor and intermediary between you and partner banks, NBFCs and insurance companies. We are not a lender, deposit-taking institution or insurance underwriter. Final approval, disbursal and policy issuance rests with the respective lender or insurer.</p>

        <h2>2. Eligibility</h2>
        <p>You must be at least 18 years old and a resident of India to use our services and submit loan or insurance applications.</p>

        <h2>3. Accuracy of information</h2>
        <p>You agree to provide accurate, complete and current information. We are not liable for any rejection or delay caused by inaccurate or incomplete information.</p>

        <h2>4. No guarantee of approval</h2>
        <p>Insurance issuance and loan approval are subject to the eligibility criteria, policies and discretion of our partner institutions. {SITE.legalName} makes no guarantee of approval, interest rate, premium amount or sum insured.</p>

        <h2>5. Fees</h2>
        <p>Our consultation is free for customers. We are compensated by our partner banks and insurers per regulatory norms. Standard processing fees levied by the lender or insurer will be communicated to you before you proceed.</p>

        <h2>6. Intellectual property</h2>
        <p>All content, design, logos and trademarks on this site are the property of {SITE.legalName} and may not be reproduced without prior written consent.</p>

        <h2>7. Limitation of liability</h2>
        <p>We are not liable for any indirect, incidental or consequential damages arising from your use of this site or our services. Our maximum aggregate liability shall not exceed the fees actually paid by you to us, if any.</p>

        <h2>8. Governing law</h2>
        <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts at {SITE.address.city}.</p>

        <h2>9. Contact</h2>
        <p>For any questions about these terms, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </div>
    </section>
  );
}
