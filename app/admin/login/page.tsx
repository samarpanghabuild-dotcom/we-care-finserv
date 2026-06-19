'use client';

import { Suspense, useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoginShell><div className="text-slate-500 text-sm">Loading…</div></LoginShell>}>
      <LoginForm />
    </Suspense>
  );
}

function LoginShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-[calc(100vh-200px)] grid place-items-center section-pad bg-slate-50">
      <div className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold">Admin login</h1>
        <p className="text-sm text-slate-500 mt-1">Sign in to view leads and analytics.</p>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const callbackUrl = search.get('callbackUrl') || '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const res = await signIn('credentials', { email, password, redirect: false, callbackUrl });
    setSubmitting(false);
    if (res?.error) setError('Invalid credentials');
    else if (res?.ok) router.push(callbackUrl);
  }

  return (
    <LoginShell>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Signing in…</> : 'Sign in'}
        </button>
      </form>
    </LoginShell>
  );
}
