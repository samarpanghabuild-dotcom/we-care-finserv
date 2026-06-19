import type { Metadata } from 'next';
import { SITE } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Wecare Finserv collects, uses, and protects your personal information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x max-w-3xl prose prose-slate">
        <h1>Privacy Policy</h1>
        <p className="text-sm text-slate-500">Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <p>{SITE.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) values your privacy and is committed to protecting your personal information. This Privacy Policy explains what data we collect, how we use it, and your rights.</p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>Contact information: name, mobile number, email, address, pincode.</li>
          <li>Demographic information: age, date of birth, gender, occupation.</li>
          <li>Financial information voluntarily submitted in loan or insurance applications (income, employment type, existing loans, CIBIL score).</li>
          <li>Usage data: pages visited, IP address, browser type — collected via cookies and analytics tools (Google Analytics, Meta Pixel).</li>
        </ul>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To process your insurance or loan application and match you with our partner banks and insurers.</li>
          <li>To contact you with quotes, follow-ups and policy or loan documentation.</li>
          <li>To send service-related emails and WhatsApp notifications.</li>
          <li>To comply with regulatory requirements under IRDAI, RBI and applicable Indian laws.</li>
        </ul>

        <h2>3. Information sharing</h2>
        <p>We share your information with our partner banks, NBFCs and insurance companies strictly for the purpose of processing your application. We do not sell your data to any third party for marketing.</p>

        <h2>4. Data security</h2>
        <p>We use bank-grade encryption (TLS 1.2+), restricted access controls, and secure cloud infrastructure to protect your data. However, no transmission over the internet is 100% secure.</p>

        <h2>5. Cookies &amp; analytics</h2>
        <p>We use cookies and tools such as Google Analytics, Google Tag Manager and Meta Pixel to understand site usage and improve our services. You can disable cookies via your browser settings.</p>

        <h2>6. Your rights</h2>
        <p>You may request access, correction or deletion of your personal data at any time by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>

        <h2>7. Children</h2>
        <p>Our services are not directed at individuals under 18. We do not knowingly collect data from minors.</p>

        <h2>8. Changes</h2>
        <p>We may update this policy from time to time. The latest version will always be available on this page.</p>

        <h2>9. Contact</h2>
        <p>For any privacy-related questions, contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>.</p>
      </div>
    </section>
  );
}
