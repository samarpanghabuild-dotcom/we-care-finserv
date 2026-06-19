const WHATSAPP_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const WHATSAPP_ADMIN_NUMBER = process.env.WHATSAPP_ADMIN_NUMBER;
const WHATSAPP_TEMPLATE_NAME = process.env.WHATSAPP_TEMPLATE_NAME || 'new_lead_alert';
const WHATSAPP_TEMPLATE_LANG = process.env.WHATSAPP_TEMPLATE_LANG || 'en';

const GRAPH_API_VERSION = 'v21.0';

interface SendArgs {
  body: string;
  templateParams?: string[];
  to?: string;
}

/**
 * Sends a WhatsApp message to the admin using Meta's WhatsApp Cloud API.
 *
 * IMPORTANT: WhatsApp does not allow free-form outbound messages outside a 24h
 * customer-service window. To send lead alerts to the admin we use an approved
 * **template message**. Create a template named WHATSAPP_TEMPLATE_NAME in Meta
 * Business Manager (see README) with N body variables matching templateParams.
 *
 * If you'd rather use a regular text message (only works when the admin has
 * messaged your number in the last 24h), pass `body` and the function will send
 * a `text` payload instead.
 */
export async function sendWhatsAppAdminAlert(args: SendArgs): Promise<void> {
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    throw new Error('WhatsApp Cloud API env vars not configured');
  }
  const to = (args.to || WHATSAPP_ADMIN_NUMBER || '').replace(/\D/g, '');
  if (!to) throw new Error('No WhatsApp recipient configured');

  const url = `https://graph.facebook.com/${GRAPH_API_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

  // Prefer template if params provided (works any time). Fallback to free text.
  const payload =
    args.templateParams && args.templateParams.length > 0
      ? {
          messaging_product: 'whatsapp',
          to,
          type: 'template',
          template: {
            name: WHATSAPP_TEMPLATE_NAME,
            language: { code: WHATSAPP_TEMPLATE_LANG },
            components: [
              {
                type: 'body',
                parameters: args.templateParams.map((p) => ({ type: 'text', text: p })),
              },
            ],
          },
        }
      : {
          messaging_product: 'whatsapp',
          to,
          type: 'text',
          text: { preview_url: false, body: args.body },
        };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`WhatsApp API ${res.status}: ${text.slice(0, 300)}`);
  }
}

export function formatLeadMessage(lead: {
  name: string;
  mobile: string;
  email?: string;
  age?: number | null;
  address?: string;
  pincode?: string;
  service?: string;
  source: string;
  timestamp: string;
}): string {
  return [
    '*NEW LEAD RECEIVED*',
    '',
    `*Name:* ${lead.name}`,
    `*Phone:* ${lead.mobile}`,
    lead.email ? `*Email:* ${lead.email}` : null,
    lead.age ? `*Age:* ${lead.age}` : null,
    lead.address ? `*Address:* ${lead.address}` : null,
    lead.pincode ? `*Pincode:* ${lead.pincode}` : null,
    lead.service ? `*Service Required:* ${lead.service}` : null,
    `*Source:* ${lead.source}`,
    '',
    `*Timestamp:* ${lead.timestamp}`,
  ]
    .filter(Boolean)
    .join('\n');
}
