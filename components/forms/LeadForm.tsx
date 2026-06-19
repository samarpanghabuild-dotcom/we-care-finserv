'use client';

import { useState } from 'react';
import { useForm, FormProvider, useFormContext } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { mainLeadSchema, type MainLeadInput } from '@/lib/validations';
import { LEAD_SERVICES } from '@/lib/constants';

const STEPS = ['Personal', 'About You', 'Address', 'Service'] as const;

export default function LeadForm() {
  const methods = useForm<MainLeadInput>({
    resolver: zodResolver(mainLeadSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      mobile: '',
      email: '',
      dob: '',
      gender: undefined,
      address: '',
      city: '',
      state: '',
      pincode: '',
      service: LEAD_SERVICES[0],
      message: '',
    },
  });
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const FIELDS_BY_STEP: (keyof MainLeadInput)[][] = [
    ['name', 'mobile', 'email'],
    ['dob', 'age', 'gender'],
    ['address', 'city', 'state', 'pincode'],
    ['service', 'message'],
  ];

  async function next() {
    const ok = await methods.trigger(FIELDS_BY_STEP[step]);
    if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function back() { setStep((s) => Math.max(s - 1, 0)); }

  async function onSubmit(data: MainLeadInput) {
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
      if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag) {
        (window as unknown as { gtag: (...a: unknown[]) => void }).gtag('event', 'lead_submit', { source: 'main-form', service: data.service });
      }
    } catch (e) {
      setServerError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="card p-8 text-center max-w-2xl mx-auto">
        <CheckCircle2 className="mx-auto text-accent-600" size={56} />
        <h3 className="mt-4 text-2xl font-semibold">Thank you!</h3>
        <p className="mt-2 text-slate-600">Our advisor will call you within 10 minutes. You&apos;ll also receive a confirmation email shortly.</p>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="card p-6 sm:p-8 max-w-2xl mx-auto">
        <Stepper step={step} />
        <div className="mt-7">
          {step === 0 && <StepPersonal />}
          {step === 1 && <StepAbout />}
          {step === 2 && <StepAddress />}
          {step === 3 && <StepService />}
        </div>
        {serverError && <p className="text-sm text-red-600 mt-4">{serverError}</p>}
        <div className="mt-7 flex items-center justify-between">
          {step > 0 ? (
            <button type="button" onClick={back} className="btn-ghost"><ChevronLeft size={16} /> Back</button>
          ) : <span />}
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} className="btn-primary">Next <ChevronRight size={16} /></button>
          ) : (
            <button type="submit" disabled={submitting} className="btn-accent">
              {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : 'Get Free Consultation'}
            </button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        {STEPS.map((s, i) => (
          <div key={s} className="flex-1 flex items-center">
            <div className={`h-7 w-7 rounded-full grid place-items-center text-xs font-semibold ${i <= step ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {i + 1}
            </div>
            <span className={`ml-2 hidden sm:inline ${i === step ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? 'bg-brand-600' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ name, label, ...rest }: React.InputHTMLAttributes<HTMLInputElement> & { name: keyof MainLeadInput; label: string }) {
  const { register, formState: { errors } } = useFormContext<MainLeadInput>();
  const err = errors[name]?.message as string | undefined;
  return (
    <div>
      <label className="label">{label}</label>
      <input className="input" {...register(name)} {...rest} />
      {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
    </div>
  );
}

function StepPersonal() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field name="name" label="Full Name" placeholder="Your full name" />
      <Field name="mobile" label="Mobile Number" placeholder="10-digit mobile" inputMode="tel" />
      <div className="sm:col-span-2">
        <Field name="email" label="Email Address" type="email" placeholder="you@example.com" />
      </div>
    </div>
  );
}

function StepAbout() {
  const { register, formState: { errors } } = useFormContext<MainLeadInput>();
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <div className="sm:col-span-2"><Field name="dob" label="Date of Birth" type="date" /></div>
      <Field name="age" label="Age" type="number" min={18} max={99} placeholder="e.g. 32" />
      <div className="sm:col-span-3">
        <label className="label">Gender</label>
        <select className="input" {...register('gender')}>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender?.message && <p className="text-xs text-red-600 mt-1">{errors.gender.message as string}</p>}
      </div>
    </div>
  );
}

function StepAddress() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="sm:col-span-2"><Field name="address" label="Complete Address" placeholder="Flat / Street / Area" /></div>
      <Field name="city" label="City" placeholder="City" />
      <Field name="state" label="State" placeholder="State" />
      <div className="sm:col-span-2"><Field name="pincode" label="Pincode" inputMode="numeric" maxLength={6} placeholder="6-digit pincode" /></div>
    </div>
  );
}

function StepService() {
  const { register, formState: { errors } } = useFormContext<MainLeadInput>();
  return (
    <div className="space-y-4">
      <div>
        <label className="label">Select Service</label>
        <select className="input" {...register('service')}>
          {LEAD_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.service?.message && <p className="text-xs text-red-600 mt-1">{errors.service.message as string}</p>}
      </div>
      <div>
        <label className="label">Additional Message (optional)</label>
        <textarea className="input min-h-[100px]" {...register('message')} placeholder="Anything specific we should know?" />
      </div>
    </div>
  );
}
