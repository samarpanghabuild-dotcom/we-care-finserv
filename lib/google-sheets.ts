import { google } from 'googleapis';

const SHEETS_ID = process.env.GOOGLE_SHEETS_ID;

function loadServiceAccount(): { client_email: string; private_key: string } | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const b64 = process.env.GOOGLE_SERVICE_ACCOUNT_JSON_BASE64;

  let json: string | undefined;
  if (b64) {
    try {
      json = Buffer.from(b64, 'base64').toString('utf-8');
    } catch {
      return null;
    }
  } else if (raw) {
    json = raw;
  }
  if (!json) return null;

  try {
    const parsed = JSON.parse(json);
    if (!parsed.client_email || !parsed.private_key) return null;
    return { client_email: parsed.client_email, private_key: parsed.private_key.replace(/\\n/g, '\n') };
  } catch {
    return null;
  }
}

async function getSheetsClient() {
  const creds = loadServiceAccount();
  if (!creds) throw new Error('Google service-account credentials not configured');
  const auth = new google.auth.JWT({
    email: creds.client_email,
    key: creds.private_key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  await auth.authorize();
  return google.sheets({ version: 'v4', auth });
}

export interface SheetLeadRow {
  leadId: string;
  date: string;
  name: string;
  mobile: string;
  email: string;
  age: string;
  address: string;
  pincode: string;
  service: string;
  source: string;
  status: string;
}

const HEADER: (keyof SheetLeadRow)[] = [
  'leadId',
  'date',
  'name',
  'mobile',
  'email',
  'age',
  'address',
  'pincode',
  'service',
  'source',
  'status',
];

async function ensureHeader(sheets: ReturnType<typeof google.sheets>) {
  if (!SHEETS_ID) throw new Error('GOOGLE_SHEETS_ID not set');
  const range = 'Leads!A1:K1';
  const current = await sheets.spreadsheets.values.get({ spreadsheetId: SHEETS_ID, range });
  const hasHeader = current.data.values && current.data.values[0] && current.data.values[0].length > 0;
  if (!hasHeader) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SHEETS_ID,
      range,
      valueInputOption: 'RAW',
      requestBody: {
        values: [
          ['Lead ID', 'Date', 'Name', 'Mobile', 'Email', 'Age', 'Address', 'Pincode', 'Service', 'Lead Source', 'Status'],
        ],
      },
    });
  }
}

export async function appendLeadToSheet(row: SheetLeadRow): Promise<void> {
  if (!SHEETS_ID) throw new Error('GOOGLE_SHEETS_ID not set');
  const sheets = await getSheetsClient();
  await ensureHeader(sheets);
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEETS_ID,
    range: 'Leads!A:K',
    valueInputOption: 'USER_ENTERED',
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values: [HEADER.map((k) => row[k])] },
  });
}
