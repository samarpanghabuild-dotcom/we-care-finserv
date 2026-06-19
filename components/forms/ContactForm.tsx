'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { contactSchema, type ContactInput } from '@/lib/validations';

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), mode: 'onBlur' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(data: ContactInput) {
    setError(null); setSubmitting(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
    } catch (e) { setError((e as Error).message); } finally { setSubmitting(false); }
  }

  if (success) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-accent-600" size={48} />
        <h3 className="mt-3 text-xl font-semibold">Message sent</h3>
        <p className="mt-2 text-slate-600">Thanks for reaching out — we&apos;ll respond shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 sm:p-8 space-y-4">
      <div>
        <label className="label">Full Name</label>
        <input className="input" {...register('name')} />
        {errors.name?.message && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Mobile</label>
          <input className="input" {...register('mobile')} inputMode="tel" />
          {errors.mobile?.message && <p className="text-xs text-red-600 mt-1">{errors.mobile.message}</p>}
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" {...register('email')} />
          {errors.email?.message && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label className="label">Message</label>
        <textarea className="input min-h-[140px]" {...register('message')} />
        {errors.message?.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
        {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : 'Send Message'}
      </button>
    </form>
  );
}
