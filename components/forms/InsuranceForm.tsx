'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { insuranceSchema, type InsuranceInput } from '@/lib/validations';

export default function InsuranceForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<InsuranceInput>({
    resolver: zodResolver(insuranceSchema),
    mode: 'onBlur',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(data: InsuranceInput) {
    setError(null); setSubmitting(true);
    try {
      const res = await fetch('/api/insurance', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
    } catch (e) { setError((e as Error).message); } finally { setSubmitting(false); }
  }

  if (success) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-accent-600" size={56} />
        <h3 className="mt-4 text-2xl font-semibold">Quote request received</h3>
        <p className="mt-2 text-slate-600">Our insurance advisor will contact you within 10 minutes with the best plans for your needs.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 sm:p-8 grid gap-4 sm:grid-cols-2">
      <Input label="Full Name" reg={register('name')} err={errors.name?.message} />
      <Input label="Mobile Number" reg={register('mobile')} err={errors.mobile?.message} inputMode="tel" />
      <Input label="Email" type="email" reg={register('email')} err={errors.email?.message} />
      <Input label="Date of Birth" type="date" reg={register('dob')} err={errors.dob?.message} />
      <Input label="Age" type="number" reg={register('age')} err={errors.age?.message as string} />
      <Select label="Gender" reg={register('gender')} err={errors.gender?.message} options={['Male', 'Female', 'Other']} />
      <div className="sm:col-span-2"><Input label="Complete Address" reg={register('address')} err={errors.address?.message} /></div>
      <Input label="City" reg={register('city')} err={errors.city?.message} />
      <Input label="State" reg={register('state')} err={errors.state?.message} />
      <Input label="Pincode" reg={register('pincode')} err={errors.pincode?.message} inputMode="numeric" maxLength={6} />
      <Select label="Existing Insurance" reg={register('existingInsurance')} err={errors.existingInsurance?.message} options={['Yes', 'No']} />
      <Input label="Sum Insured Required" reg={register('sumInsured')} err={errors.sumInsured?.message} placeholder="e.g. 5 Lakh" />
      <Input label="Family Members Covered" reg={register('familyMembers')} err={errors.familyMembers?.message} placeholder="e.g. Self + Spouse + 2 kids" />
      <Input label="Occupation" reg={register('occupation')} err={errors.occupation?.message} />
      {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={submitting} className="btn-accent w-full justify-center">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : 'Get My Free Quote'}
        </button>
      </div>
    </form>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string; reg: ReturnType<ReturnType<typeof useForm>['register']>; err?: string }) {
  const { label, reg, err, ...rest } = props;
  return (
    <div>
      <label className="label">{label}</label>
      <input className="input" {...reg} {...rest} />
      {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
    </div>
  );
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; reg: ReturnType<ReturnType<typeof useForm>['register']>; err?: string; options: string[] }) {
  const { label, reg, err, options, ...rest } = props;
  return (
    <div>
      <label className="label">{label}</label>
      <select className="input" {...reg} {...rest}>
        <option value="">Select</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
    </div>
  );
}
