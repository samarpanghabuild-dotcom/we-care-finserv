'use client';

import { useState } from 'react';
import { Download, CheckCircle2 } from 'lucide-react';

export default function PdfMagnet() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/pdf-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
      if (typeof window !== 'undefined') window.open(json.downloadUrl || '/lead-magnet.pdf', '_blank');
      if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag) {
        (window as unknown as { gtag: (...a: unknown[]) => void }).gtag('event', 'pdf_download', { source: 'pdf-magnet' });
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section-pad bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
      <div className="container-x grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block uppercase tracking-widest text-xs font-semibold text-accent-400 mb-3">Free Guide</span>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight text-white">
            7 Ways to Get Faster Loan Approval &amp; Better Insurance Coverage
          </h2>
          <p className="mt-4 text-brand-100 max-w-lg">
            Practical, no-fluff tips from senior advisors — covers CIBIL improvement, documentation, claim settlement, and choosing the right cover.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-brand-100">
            <li>✓ Improve your CIBIL score in 90 days</li>
            <li>✓ Avoid common reasons for loan rejection</li>
            <li>✓ Complete documentation checklist</li>
            <li>✓ Choose the right insurance sum insured</li>
            <li>✓ Maximise claim settlement success</li>
          </ul>
        </div>

        <div className="card p-6 sm:p-8 text-slate-800 bg-white">
          {success ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto text-accent-600" size={48} />
              <h3 className="mt-3 font-semibold text-lg">Your guide is on its way!</h3>
              <p className="text-sm text-slate-600 mt-2">Check your email — we&apos;ve sent a download link. We&apos;ll also reach out shortly.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900 mb-1">Get the free PDF</h3>
              <p className="text-sm text-slate-600 mb-3">Enter your details — we&apos;ll email the guide instantly.</p>
              <div>
                <label className="label">Name</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
              </div>
              <div>
                <label className="label">Mobile</label>
                <input className="input" value={mobile} onChange={(e) => setMobile(e.target.value)} required inputMode="tel" />
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-accent w-full justify-center">
                <Download size={16} /> {submitting ? 'Sending…' : 'Download Free Guide'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
