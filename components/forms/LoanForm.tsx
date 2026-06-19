'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { loanSchema, type LoanInput } from '@/lib/validations';

const LOAN_TYPES = ['Personal Loan', 'Business Loan', 'Car Loan', 'Vehicle Loan', 'Used Car Loan'] as const;
const EMPLOYMENT = ['Salaried', 'Self-Employed', 'Business Owner', 'Professional', 'Other'] as const;

export default function LoanForm({ defaultLoanType }: { defaultLoanType?: (typeof LOAN_TYPES)[number] }) {
  const { register, handleSubmit, formState: { errors } } = useForm<LoanInput>({
    resolver: zodResolver(loanSchema),
    defaultValues: { loanType: defaultLoanType || 'Personal Loan' },
    mode: 'onBlur',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(data: LoanInput) {
    setError(null); setSubmitting(true);
    try {
      const res = await fetch('/api/loans', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Submission failed');
      setSuccess(true);
    } catch (e) { setError((e as Error).message); } finally { setSubmitting(false); }
  }

  if (success) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto text-accent-600" size={56} />
        <h3 className="mt-4 text-2xl font-semibold">Application received</h3>
        <p className="mt-2 text-slate-600">Our loan advisor will call you within 10 minutes with eligibility &amp; interest rate options.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 sm:p-8 grid gap-4 sm:grid-cols-2">
      <Input label="Full Name" reg={register('name')} err={errors.name?.message} />
      <Input label="Mobile Number" reg={register('mobile')} err={errors.mobile?.message} inputMode="tel" />
      <div className="sm:col-span-2"><Input label="Email" type="email" reg={register('email')} err={errors.email?.message} /></div>
      <div className="sm:col-span-2"><Input label="Complete Address" reg={register('address')} err={errors.address?.message} /></div>
      <Input label="City" reg={register('city')} err={errors.city?.message} />
      <Input label="State" reg={register('state')} err={errors.state?.message} />
      <Input label="Pincode" reg={register('pincode')} err={errors.pincode?.message} inputMode="numeric" maxLength={6} />
      <Select label="Employment Type" reg={register('employmentType')} err={errors.employmentType?.message} options={[...EMPLOYMENT]} />
      <Input label="Monthly Income (₹)" reg={register('monthlyIncome')} err={errors.monthlyIncome?.message} placeholder="e.g. 75000" />
      <Input label="Existing Loans (if any)" reg={register('existingLoans')} err={errors.existingLoans?.message} placeholder="EMI amount or 'None'" />
      <Input label="Loan Amount Required (₹)" reg={register('loanAmount')} err={errors.loanAmount?.message} placeholder="e.g. 500000" />
      <Select label="Loan Type" reg={register('loanType')} err={errors.loanType?.message} options={[...LOAN_TYPES]} />
      <Input label="CIBIL Score (optional)" reg={register('cibilScore')} err={errors.cibilScore?.message} placeholder="e.g. 750" />
      {error && <p className="sm:col-span-2 text-sm text-red-600">{error}</p>}
      <div className="sm:col-span-2">
        <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : 'Submit Application'}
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
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      {err && <p className="text-xs text-red-600 mt-1">{err}</p>}
    </div>
  );
}
