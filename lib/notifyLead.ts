import { connectDB } from './mongodb';
import { Lead, LeadDoc } from './models/Lead';
import { sendAdminLeadEmail, sendCustomerConfirmation, sendPdfLeadMagnet } from './email';
import { sendWhatsAppAdminAlert, formatLeadMessage } from './whatsapp';
import { appendLeadToSheet } from './google-sheets';

type Channel = 'email' | 'whatsapp' | 'sheets';

async function withRetry<T>(fn: () => Promise<T>, retries = 2, delayMs = 600): Promise<T> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
      if (i < retries) await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
    }
  }
  throw lastErr;
}

interface NotifyOpts {
  sendCustomerEmail?: boolean;
  sendPdfMagnet?: boolean;
}

/**
 * Fan out a saved lead to email, WhatsApp and Google Sheets in parallel.
 * Every channel runs independently with retry — a failure in one does not
 * block the others. The Lead doc is updated with a per-channel delivery status
 * so the admin dashboard can flag leads that didn't reach all channels.
 */
export async function notifyAllChannels(lead: LeadDoc, opts: NotifyOpts = {}): Promise<void> {
  await connectDB();
  const leadId = String(lead._id);
  const timestamp = new Date(lead.createdAt ?? Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
  });

  const errors: string[] = [];
  const status: Record<Channel, 'ok' | 'failed' | 'skipped'> = {
    email: 'skipped',
    whatsapp: 'skipped',
    sheets: 'skipped',
  };

  const tasks: Promise<void>[] = [];

  // Email — admin notification + optional customer confirmation + optional PDF.
  if (process.env.RESEND_API_KEY && process.env.ADMIN_NOTIFY_EMAIL) {
    tasks.push(
      withRetry(() =>
        sendAdminLeadEmail({
          leadId,
          name: lead.name,
          mobile: lead.mobile,
          email: lead.email ?? undefined,
          service: lead.service,
          source: lead.source,
          details: {
            Age: lead.age ?? '',
            Gender: lead.gender,
            DOB: lead.dob,
            Address: lead.address,
            City: lead.city,
            State: lead.state,
            Pincode: lead.pincode,
            Occupation: lead.occupation,
            'Existing Insurance': lead.existingInsurance,
            'Sum Insured': lead.sumInsured,
            'Family Members': lead.familyMembers,
            'Employment Type': lead.employmentType,
            'Monthly Income': lead.monthlyIncome,
            'Existing Loans': lead.existingLoans,
            'Loan Amount': lead.loanAmount,
            'Loan Type': lead.loanType,
            'CIBIL Score': lead.cibilScore,
            Message: lead.message,
          },
          timestamp,
        })
      )
        .then(async () => {
          status.email = 'ok';
          if (opts.sendCustomerEmail && lead.email) {
            await withRetry(() =>
              sendCustomerConfirmation({ to: lead.email!, name: lead.name, service: lead.service, source: lead.source })
            ).catch((e) => errors.push(`customer-email: ${(e as Error).message}`));
          }
          if (opts.sendPdfMagnet && lead.email) {
            await withRetry(() => sendPdfLeadMagnet({ to: lead.email!, name: lead.name })).catch((e) =>
              errors.push(`pdf-email: ${(e as Error).message}`)
            );
          }
        })
        .catch((e: Error) => {
          status.email = 'failed';
          errors.push(`email: ${e.message}`);
        })
    );
  }

  // WhatsApp — to admin number.
  if (process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
    const body = formatLeadMessage({
      name: lead.name,
      mobile: lead.mobile,
      email: lead.email ?? undefined,
      age: lead.age,
      address: lead.address,
      pincode: lead.pincode,
      service: lead.service,
      source: lead.source,
      timestamp,
    });
    tasks.push(
      withRetry(() =>
        sendWhatsAppAdminAlert({
          body,
          templateParams: [
            lead.name,
            lead.mobile,
            lead.service || lead.source,
            lead.email || '—',
            lead.pincode || '—',
            timestamp,
          ],
        })
      )
        .then(() => {
          status.whatsapp = 'ok';
        })
        .catch((e: Error) => {
          status.whatsapp = 'failed';
          errors.push(`whatsapp: ${e.message}`);
        })
    );
  }

  // Google Sheets backup.
  if (process.env.GOOGLE_SHEETS_ID && (process.env.GOOGLE_SERVICE_ACCOUNT_JSON || process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64)) {
    tasks.push(
      withRetry(() =>
        appendLeadToSheet({
          leadId,
          date: timestamp,
          name: lead.name,
          mobile: lead.mobile,
          email: lead.email || '',
          age: lead.age ? String(lead.age) : '',
          address: [lead.address, lead.city, lead.state].filter(Boolean).join(', '),
          pincode: lead.pincode || '',
          service: lead.service || '',
          source: lead.source,
          status: lead.status || 'new',
        })
      )
        .then(() => {
          status.sheets = 'ok';
        })
        .catch((e: Error) => {
          status.sheets = 'failed';
          errors.push(`sheets: ${e.message}`);
        })
    );
  }

  await Promise.allSettled(tasks);

  // Persist delivery audit on the lead doc.
  try {
    await Lead.findByIdAndUpdate(lead._id, {
      $set: {
        'delivery.email': status.email,
        'delivery.whatsapp': status.whatsapp,
        'delivery.sheets': status.sheets,
        'delivery.errors': errors,
      },
    });
  } catch (e) {
    console.error('[notifyLead] Failed to write delivery audit:', e);
  }
}
