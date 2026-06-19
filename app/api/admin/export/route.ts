import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { Lead } from '@/lib/models/Lead';
import * as XLSX from 'xlsx';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(_req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const leads = await Lead.find({}).sort({ createdAt: -1 }).lean();

  const rows = leads.map((l) => ({
    'Lead ID': String(l._id),
    Date: l.createdAt ? new Date(l.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) : '',
    Name: l.name,
    Mobile: l.mobile,
    Email: l.email || '',
    Age: l.age ?? '',
    Gender: l.gender || '',
    Address: [l.address, l.city, l.state].filter(Boolean).join(', '),
    Pincode: l.pincode || '',
    Service: l.service || '',
    Source: l.source,
    Status: l.status || 'new',
    Message: l.message || '',
    'Loan Amount': l.loanAmount || '',
    'Monthly Income': l.monthlyIncome || '',
    'Sum Insured': l.sumInsured || '',
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Leads');
  const buf = XLSX.write(wb, { type: 'array', bookType: 'xlsx' }) as ArrayBuffer;

  return new NextResponse(buf, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="wecare-leads-${new Date().toISOString().slice(0, 10)}.xlsx"`,
    },
  });
}
