import { NextRequest, NextResponse } from 'next/server';
import { ZodSchema, ZodError } from 'zod';
import { connectDB } from './mongodb';
import { Lead } from './models/Lead';
import { notifyAllChannels } from './notifyLead';

export function jsonError(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: false, error: message, ...extra }, { status });
}

export function jsonOk(extra?: Record<string, unknown>) {
  return NextResponse.json({ ok: true, ...extra }, { status: 200 });
}

type ParseResult<T> = { data: T; error?: undefined } | { data?: undefined; error: NextResponse };

export async function parseBody<T>(req: NextRequest, schema: ZodSchema<T>): Promise<ParseResult<T>> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { error: jsonError('Invalid JSON payload') };
  }
  try {
    const data = schema.parse(raw);
    return { data };
  } catch (e) {
    if (e instanceof ZodError) {
      return {
        error: jsonError('Validation failed', 422, {
          issues: e.errors.map((err) => ({ path: err.path.join('.'), message: err.message })),
        }),
      };
    }
    return { error: jsonError('Invalid input') };
  }
}

export function clientMeta(req: NextRequest) {
  return {
    ip:
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      '',
    userAgent: req.headers.get('user-agent') || '',
  };
}

/**
 * Save a lead and fan out notifications.
 *
 * The DB write is awaited (so a Mongo failure surfaces to the user), but the
 * notify fan-out runs in the background — we never want to make the user wait
 * on third-party APIs (WhatsApp, Resend, Google Sheets can be slow or flaky).
 * `notifyAllChannels` records per-channel delivery status on the lead doc, so
 * the admin dashboard can flag and retry leads that didn't reach all channels.
 */
export async function createLeadAndNotify(
  data: Record<string, unknown>,
  meta: { ip: string; userAgent: string },
  opts: { sendCustomerEmail?: boolean; sendPdfMagnet?: boolean } = {}
) {
  await connectDB();
  const lead = await Lead.create({ ...data, ...meta });
  // Fire-and-forget: don't block the response on third-party APIs.
  notifyAllChannels(lead, opts).catch((e) => console.error('[notifyLead] failed:', e));
  return lead;
}
