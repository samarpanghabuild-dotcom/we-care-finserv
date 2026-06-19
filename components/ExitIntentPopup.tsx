'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle2, Sparkles } from 'lucide-react';

const SESSION_KEY = 'wecare-exit-shown';

export default function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem(SESSION_KEY) === '1') return;

    let triggered = false;
    const showOnce = () => {
      if (triggered) return;
      triggered = true;
      sessionStorage.setItem(SESSION_KEY, '1');
      setOpen(true);
    };

    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && (e.relatedTarget === null || (e.relatedTarget as Node).nodeName === 'HTML')) {
        showOnce();
      }
    };

    // Mobile fallback — fire after 25s if user is still around.
    const isTouch = window.matchMedia('(hover: none)').matches;
    let timer: number | undefined;
    if (isTouch) {
      timer = window.setTimeout(showOnce, 25000);
    } else {
      document.addEventListener('mouseout', onMouseOut);
    }

    return () => {
      document.removeEventListener('mouseout', onMouseOut);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/exit-popup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)}>
      <div className="w-full max-w-md card overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="relative bg-gradient-to-br from-brand-600 to-accent-600 text-white p-6">
          <button onClick={() => setOpen(false)} aria-label="Close" className="absolute top-3 right-3 p-1.5 rounded-lg hover:bg-white/20"><X size={18} /></button>
          <Sparkles size={28} className="mb-3" />
          <h3 className="text-2xl font-semibold">Wait! Get Free Expert Consultation</h3>
          <p className="text-sm text-white/90 mt-2">Get assistance for Mediclaim Insurance, Personal Loans, Business Loans and Vehicle Finance.</p>
        </div>
        <div className="p-6">
          {success ? (
            <div className="py-2 text-center">
              <CheckCircle2 className="mx-auto text-accent-600" size={44} />
              <p className="mt-3 font-medium text-slate-900">Thanks — we&apos;ll be in touch within minutes.</p>
              <button onClick={() => setOpen(false)} className="btn-primary mt-5 mx-auto">Close</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="label">Name</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} placeholder="Your name" />
              </div>
              <div>
                <label className="label">Mobile Number</label>
                <input className="input" value={mobile} onChange={(e) => setMobile(e.target.value)} required inputMode="tel" placeholder="10-digit mobile" />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button type="submit" disabled={submitting} className="btn-accent w-full justify-center">
                {submitting ? 'Sending…' : 'Get Free Consultation'}
              </button>
              <p className="text-xs text-slate-500 text-center">No spam. We respect your privacy.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
