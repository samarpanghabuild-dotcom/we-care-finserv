'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { LEAD_SERVICES } from '@/lib/constants';

interface Props { open: boolean; onClose: () => void; }

export default function CallbackPopup({ open, onClose }: Props) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState<string>(LEAD_SERVICES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) { setSuccess(false); setError(null); }
  }, [open]);

  if (!open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, service }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
      if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag) {
        (window as unknown as { gtag: (...a: unknown[]) => void }).gtag('event', 'lead_submit', { source: 'callback' });
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="w-full max-w-md card p-6 sm:p-7" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Request Callback in 10 Minutes</h3>
            <p className="text-sm text-slate-500 mt-1">Share your details — our advisor calls right back.</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} /></button>
        </div>

        {success ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto text-accent-600" size={44} />
            <p className="mt-3 font-medium text-slate-900">Our team will contact you shortly.</p>
            <button onClick={onClose} className="btn-primary mt-5 mx-auto">Close</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <div>
              <label className="label">Full Name</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} placeholder="Your name" />
            </div>
            <div>
              <label className="label">Mobile Number</label>
              <input className="input" value={mobile} onChange={(e) => setMobile(e.target.value)} required inputMode="tel" placeholder="10-digit mobile" />
            </div>
            <div>
              <label className="label">Service Interested In</label>
              <select className="input" value={service} onChange={(e) => setService(e.target.value)}>
                {LEAD_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
              {submitting ? 'Sending…' : 'Request Callback in 10 Minutes'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
