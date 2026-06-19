import type { Metadata } from 'next';
import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';
import { SITE } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Contact Wecare Finserv — Insurance & Loan Help',
  description: 'Get in touch with Wecare Finserv. Call, WhatsApp or email — our advisors respond within 10 minutes.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <section className="section-pad bg-white min-h-[calc(100vh-200px)]">
      <div className="container-x grid lg:grid-cols-2 gap-12">
        <div>
          <span className="eyebrow">Contact Us</span>
          <h1 className="text-4xl sm:text-5xl font-semibold">Let&apos;s talk</h1>
          <p className="mt-3 text-slate-600 max-w-md">Pick the channel that works best for you — our team responds within 10 minutes during business hours.</p>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700"><Phone size={18} /></div>
              <div>
                <p className="text-sm text-slate-500">Call us</p>
                <a href={`tel:${SITE.phone}`} className="font-semibold text-slate-900 hover:text-brand-700">{SITE.phone}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-50 text-accent-700">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 003.7 17.4L2 22l4.7-1.6A11 11 0 1020.5 3.5z" /></svg>
              </div>
              <div>
                <p className="text-sm text-slate-500">WhatsApp</p>
                <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:text-accent-700">+{SITE.whatsapp}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700"><Mail size={18} /></div>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <a href={`mailto:${SITE.email}`} className="font-semibold text-slate-900 hover:text-brand-700">{SITE.email}</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700"><MapPin size={18} /></div>
              <div>
                <p className="text-sm text-slate-500">Office</p>
                <p className="font-semibold text-slate-900">{SITE.address.street}, {SITE.address.city}, {SITE.address.state} {SITE.address.pincode}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-5">Send us a message</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
