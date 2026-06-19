import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { Lead } from '@/lib/models/Lead';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const url = new URL(req.url);
  const q = url.searchParams.get('q')?.trim();
  const service = url.searchParams.get('service')?.trim();
  const status = url.searchParams.get('status')?.trim();
  const source = url.searchParams.get('source')?.trim();
  const limit = Math.min(Number(url.searchParams.get('limit') || 100), 500);

  const filter: Record<string, unknown> = {};
  if (service) filter.service = service;
  if (status) filter.status = status;
  if (source) filter.source = source;
  if (q) {
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: re }, { mobile: re }, { email: re }];
  }

  const [leads, total, today, insurance, loan] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).limit(limit).lean(),
    Lead.countDocuments({}),
    Lead.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
    }),
    Lead.countDocuments({ service: { $in: ['Mediclaim Insurance', 'Health Insurance'] } }),
    Lead.countDocuments({
      service: { $in: ['Personal Loan', 'Business Loan', 'Car Loan', 'Vehicle Loan', 'Used Car Loan'] },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    leads,
    stats: { total, today, insurance, loan },
  });
}
