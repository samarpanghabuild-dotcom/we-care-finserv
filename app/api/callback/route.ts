import { NextRequest } from 'next/server';
import { callbackSchema } from '@/lib/validations';
import { parseBody, clientMeta, createLeadAndNotify, jsonOk } from '@/lib/apiHelpers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { data, error } = await parseBody(req, callbackSchema);
  if (error) return error;
  const lead = await createLeadAndNotify({ ...data, source: 'callback' }, clientMeta(req));
  return jsonOk({ leadId: String(lead._id) });
}
