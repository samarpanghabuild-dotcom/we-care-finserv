import { NextRequest } from 'next/server';
import { loanSchema } from '@/lib/validations';
import { parseBody, clientMeta, createLeadAndNotify, jsonOk } from '@/lib/apiHelpers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { data, error } = await parseBody(req, loanSchema);
  if (error) return error;
  const lead = await createLeadAndNotify(
    { ...data, service: data.loanType, source: 'loan-application' },
    clientMeta(req),
    { sendCustomerEmail: true }
  );
  return jsonOk({ leadId: String(lead._id) });
}
