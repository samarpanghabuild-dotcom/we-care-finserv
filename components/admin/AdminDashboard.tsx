'use client';

import { useEffect, useState, useCallback } from 'react';
import { signOut } from 'next-auth/react';
import { Download, LogOut, RefreshCw, Search, Phone, Mail } from 'lucide-react';
import { LEAD_SERVICES, LEAD_STATUSES, LEAD_SOURCES } from '@/lib/constants';

interface LeadRow {
  _id: string;
  name: string;
  mobile: string;
  email?: string;
  service?: string;
  source: string;
  status: string;
  createdAt: string;
  age?: number;
  pincode?: string;
  city?: string;
  state?: string;
  delivery?: { email?: string; whatsapp?: string; sheets?: string };
}

interface Stats { total: number; today: number; insurance: number; loan: number }

export default function AdminDashboard() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, today: 0, insurance: 0, loan: 0 });
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [service, setService] = useState('');
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (service) params.set('service', service);
    if (status) params.set('status', status);
    if (source) params.set('source', source);
    const res = await fetch(`/api/admin/leads?${params.toString()}`, { cache: 'no-store' });
    const json = await res.json();
    if (json.ok) { setLeads(json.leads); setStats(json.stats); }
    setLoading(false);
  }, [q, service, status, source]);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(id: string, newStatus: string) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) setLeads((prev) => prev.map((l) => (l._id === id ? { ...l, status: newStatus } : l)));
  }

  return (
    <section className="bg-slate-50 min-h-screen">
      <div className="bg-white border-b border-slate-100 sticky top-16 z-30">
        <div className="container-x py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Admin · Leads</h1>
          <div className="flex items-center gap-2">
            <button onClick={load} className="btn-ghost py-2 text-sm"><RefreshCw size={14} /> Refresh</button>
            <a href="/api/admin/export" className="btn-primary py-2 text-sm"><Download size={14} /> Export Excel</a>
            <button onClick={() => signOut({ callbackUrl: '/admin/login' })} className="btn-ghost py-2 text-sm"><LogOut size={14} /> Sign out</button>
          </div>
        </div>
      </div>

      <div className="container-x py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Leads" value={stats.total} />
          <StatCard label="Today's Leads" value={stats.today} accent />
          <StatCard label="Insurance Leads" value={stats.insurance} />
          <StatCard label="Loan Leads" value={stats.loan} />
        </div>

        <div className="card mt-6 p-4 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="input pl-9" placeholder="Search name, mobile or email…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="input w-auto" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">All services</option>
            {LEAD_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input w-auto" value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="">All sources</option>
            {LEAD_SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="card mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider text-xs">
              <tr>
                <th className="text-left p-3">Date</th>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Contact</th>
                <th className="text-left p-3">Service</th>
                <th className="text-left p-3">Source</th>
                <th className="text-left p-3">Delivery</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-500">Loading…</td></tr>
              ) : leads.length === 0 ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-500">No leads yet.</td></tr>
              ) : leads.map((l) => (
                <tr key={l._id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-3 text-slate-500 whitespace-nowrap">{new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
                  <td className="p-3 font-medium text-slate-900">
                    {l.name}
                    {(l.age || l.pincode) && <div className="text-xs text-slate-500">{[l.age && `${l.age}y`, l.city, l.pincode].filter(Boolean).join(' · ')}</div>}
                  </td>
                  <td className="p-3">
                    <a href={`tel:${l.mobile}`} className="inline-flex items-center gap-1 text-brand-700 hover:underline"><Phone size={12} /> {l.mobile}</a>
                    {l.email && <div className="text-xs text-slate-500 mt-0.5"><a href={`mailto:${l.email}`} className="inline-flex items-center gap-1 hover:underline"><Mail size={11} /> {l.email}</a></div>}
                  </td>
                  <td className="p-3 text-slate-700">{l.service || '—'}</td>
                  <td className="p-3"><Badge>{l.source}</Badge></td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <DeliveryDot label="E" state={l.delivery?.email} />
                      <DeliveryDot label="W" state={l.delivery?.whatsapp} />
                      <DeliveryDot label="S" state={l.delivery?.sheets} />
                    </div>
                  </td>
                  <td className="p-3">
                    <select value={l.status} onChange={(e) => updateStatus(l._id, e.target.value)} className="input py-1 px-2 text-xs w-auto">
                      {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function StatCard({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`card p-5 ${accent ? 'bg-gradient-to-br from-brand-600 to-accent-600 text-white border-0' : ''}`}>
      <p className={`text-xs uppercase tracking-wider ${accent ? 'text-white/80' : 'text-slate-500'}`}>{label}</p>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-0.5 rounded-full">{children}</span>;
}

function DeliveryDot({ label, state }: { label: string; state?: string }) {
  const color = state === 'ok' ? 'bg-accent-500' : state === 'failed' ? 'bg-red-500' : state === 'skipped' ? 'bg-slate-300' : 'bg-amber-400';
  const title = `${label}: ${state || 'pending'}`;
  return (
    <span title={title} className={`inline-flex items-center justify-center h-5 w-5 rounded-full text-[10px] font-semibold text-white ${color}`}>
      {label}
    </span>
  );
}
