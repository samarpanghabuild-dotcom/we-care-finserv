import { NextRequest } from 'next/server';
import { pdfDownloadSchema } from '@/lib/validations';
import { parseBody, clientMeta, createLeadAndNotify, jsonOk } from '@/lib/apiHelpers';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const { data, error } = await parseBody(req, pdfDownloadSchema);
  if (error) return error;
  const lead = await createLeadAndNotify(
    { ...data, source: 'pdf-download' },
    clientMeta(req),
    { sendCustomerEmail: true, sendPdfMagnet: true }
  );
  return jsonOk({ leadId: String(lead._id), downloadUrl: '/lead-magnet.pdf' });
}
