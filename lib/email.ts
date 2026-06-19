import { Resend } from 'resend';

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

const EMAIL_FROM = process.env.EMAIL_FROM || 'Wecare Finserv <noreply@wecarefinserv.com>';
const ADMIN_NOTIFY_EMAIL = process.env.ADMIN_NOTIFY_EMAIL || '';

export interface LeadEmailPayload {
  leadId: string;
  name: string;
  mobile: string;
  email?: string;
  service?: string;
  source: string;
  details: Record<string, string | number | undefined | null>;
  timestamp: string;
}

function brandHeader() {
  return `
    <div style="background:#1d4ed8;padding:20px 24px;color:#fff;border-radius:10px 10px 0 0;">
      <h2 style="margin:0;font-family:Arial,sans-serif;font-size:20px;">Wecare Finserv</h2>
      <p style="margin:4px 0 0;font-size:12px;opacity:.85;">Insurance &amp; Loan Solutions</p>
    </div>`;
}

function detailsTable(rows: Record<string, unknown>): string {
  const safe = (s: unknown) => String(s ?? '—').replace(/</g, '&lt;');
  const trs = Object.entries(rows)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(
      ([k, v]) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#334155;width:38%;">${safe(k)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#0f172a;">${safe(v)}</td>
      </tr>`
    )
    .join('');
  return `<table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">${trs}</table>`;
}

export async function sendAdminLeadEmail(payload: LeadEmailPayload): Promise<void> {
  if (!resend) throw new Error('RESEND_API_KEY not configured');
  if (!ADMIN_NOTIFY_EMAIL) throw new Error('ADMIN_NOTIFY_EMAIL not configured');

  const subject = `New lead — ${payload.service || payload.source} — ${payload.name}`;
  const html = `
    <div style="max-width:640px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;font-family:Arial,sans-serif;">
      ${brandHeader()}
      <div style="padding:24px;">
        <p style="margin:0 0 6px;color:#0f172a;font-size:16px;"><strong>New lead received</strong></p>
        <p style="margin:0 0 18px;color:#64748b;font-size:13px;">Lead ID: ${payload.leadId} · Source: ${payload.source}</p>
        ${detailsTable({
          Name: payload.name,
          Mobile: payload.mobile,
          Email: payload.email,
          Service: payload.service,
          ...payload.details,
          Timestamp: payload.timestamp,
        })}
        <p style="margin-top:24px;color:#64748b;font-size:12px;">Follow up within 10 minutes for best conversion. Login to the admin dashboard to update status.</p>
      </div>
    </div>`;

  await resend.emails.send({
    from: EMAIL_FROM,
    to: ADMIN_NOTIFY_EMAIL.split(',').map((s) => s.trim()).filter(Boolean),
    subject,
    html,
    replyTo: payload.email,
  });
}

export async function sendCustomerConfirmation(opts: {
  to: string;
  name: string;
  service?: string;
  source: string;
}): Promise<void> {
  if (!resend) throw new Error('RESEND_API_KEY not configured');
  if (!opts.to) return;
  const html = `
    <div style="max-width:640px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;font-family:Arial,sans-serif;">
      ${brandHeader()}
      <div style="padding:24px;">
        <p style="margin:0 0 12px;color:#0f172a;font-size:16px;">Hi ${opts.name},</p>
        <p style="margin:0 0 12px;color:#334155;font-size:14px;line-height:1.6;">
          Thank you for choosing <strong>Wecare Finserv</strong>. We have received your enquiry${
            opts.service ? ` for <strong>${opts.service}</strong>` : ''
          } and one of our advisors will reach out shortly.
        </p>
        <p style="margin:0 0 16px;color:#334155;font-size:14px;line-height:1.6;">
          Need to talk now? WhatsApp or call us directly — our team is happy to help.
        </p>
        <div style="margin:18px 0;">
          <a href="https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || ''}"
             style="display:inline-block;background:#25D366;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600;">WhatsApp Us</a>
          <a href="tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || ''}"
             style="display:inline-block;background:#1d4ed8;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600;margin-left:8px;">Call Now</a>
        </div>
        <p style="margin:24px 0 0;color:#64748b;font-size:12px;">— Wecare Finserv Team</p>
      </div>
    </div>`;

  await resend.emails.send({
    from: EMAIL_FROM,
    to: opts.to,
    subject: `We received your enquiry — Wecare Finserv`,
    html,
  });
}

export async function sendPdfLeadMagnet(opts: { to: string; name: string }): Promise<void> {
  if (!resend) throw new Error('RESEND_API_KEY not configured');
  const downloadUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ''}/lead-magnet.pdf`;
  const html = `
    <div style="max-width:640px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;font-family:Arial,sans-serif;">
      ${brandHeader()}
      <div style="padding:24px;">
        <p style="margin:0 0 12px;color:#0f172a;font-size:16px;">Hi ${opts.name},</p>
        <p style="margin:0 0 12px;color:#334155;font-size:14px;line-height:1.6;">
          Your free guide <em>"7 Ways to Get Faster Loan Approval &amp; Better Insurance Coverage"</em> is ready.
        </p>
        <p style="margin:16px 0;">
          <a href="${downloadUrl}" style="display:inline-block;background:#1d4ed8;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:600;">Download PDF</a>
        </p>
        <p style="margin:18px 0 0;color:#64748b;font-size:12px;">If the button doesn't work, copy this link: ${downloadUrl}</p>
      </div>
    </div>`;
  await resend.emails.send({
    from: EMAIL_FROM,
    to: opts.to,
    subject: 'Your free guide — 7 Ways to Get Faster Loan Approval',
    html,
  });
}
