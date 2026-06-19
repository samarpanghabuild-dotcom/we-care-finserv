import { NextRequest } from 'next/server';
import { insuranceSchema } from '@/lib/validations';
import { parseBody, clientMeta, createLeadAndNotify, jsonOk } from '@/lib/apiHelpers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { data, error } = await parseBody(req, insuranceSchema);
  if (error) return error;
  const lead = await createLeadAndNotify(
    { ...data, service: 'Health Insurance', source: 'insurance-quote' },
    clientMeta(req),
    { sendCustomerEmail: true }
  );
  return jsonOk({ leadId: String(lead._id) });
}
