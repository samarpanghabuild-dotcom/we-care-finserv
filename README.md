# Wecare Finserv — Insurance & Loan Lead Generation Website

Production-ready Next.js 15 + TypeScript + MongoDB + Resend + WhatsApp Cloud API + Google Sheets app for **Wecare Finserv**, optimised for maximum lead capture.

## ✨ Features

- **8 pages**: Home, Insurance, Loans, Apply, Contact, About, Privacy, Terms
- **7 lead-capture surfaces**: Multi-step main form · Insurance quote · Loan application · Callback popup · Exit-intent popup · PDF lead magnet · Contact form
- **Multi-channel notifications**: MongoDB + Admin Email (Resend) + Admin WhatsApp (Meta Cloud API) + Google Sheets backup — each with retry, never blocks the user
- **Floating buttons**: WhatsApp · Call now · Request callback
- **Admin dashboard** with NextAuth (credentials), search/filter, status update, Excel export, per-channel delivery audit
- **SEO**: Open Graph, JSON-LD FinancialService schema, sitemap.xml, robots.txt, per-page metadata
- **Analytics**: GA4, GTM, Meta Pixel — all wired with form/CTA event tracking
- **Mobile-first responsive** Tailwind UI with smooth Framer Motion animations and blue/white/green palette

---

## 🧱 Tech Stack

| Layer | Stack |
|---|---|
| Frontend | Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion · React Hook Form · Zod |
| Backend | Next.js API Routes (Node runtime) |
| Database | MongoDB Atlas (Mongoose) |
| Auth | NextAuth (Credentials, bcrypt) |
| Email | Resend |
| WhatsApp | Meta WhatsApp Cloud API (Graph v21) |
| Sheets backup | Google Sheets API (service account) |
| Excel export | xlsx |
| Deploy | Vercel |

---

## 📂 Folder Structure

```
wecare-finserv/
├── app/
│   ├── layout.tsx           # Root layout, metadata, JSON-LD, floating buttons
│   ├── page.tsx             # Home
│   ├── insurance/page.tsx
│   ├── loans/page.tsx
│   ├── apply/page.tsx
│   ├── contact/page.tsx
│   ├── about/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── admin/
│   │   ├── login/page.tsx
│   │   └── page.tsx
│   ├── api/
│   │   ├── leads/route.ts            # main multi-step form
│   │   ├── insurance/route.ts        # insurance quote
│   │   ├── loans/route.ts            # loan application
│   │   ├── callback/route.ts         # callback popup
│   │   ├── exit-popup/route.ts       # exit-intent popup
│   │   ├── pdf-download/route.ts     # lead magnet
│   │   ├── contact/route.ts          # contact form
│   │   ├── auth/[...nextauth]/route.ts
│   │   └── admin/
│   │       ├── leads/route.ts        # list (auth)
│   │       ├── leads/[id]/route.ts   # status update (auth)
│   │       └── export/route.ts       # Excel export (auth)
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── Header.tsx           # sticky, responsive
│   ├── Footer.tsx
│   ├── FloatingButtons.tsx  # WhatsApp + Call + Callback
│   ├── CallbackPopup.tsx
│   ├── ExitIntentPopup.tsx
│   ├── AnalyticsScripts.tsx # GA4 + GTM + Meta Pixel
│   ├── Providers.tsx        # SessionProvider
│   ├── sections/            # Hero, Features, Services, WhyChooseUs, Testimonials, FAQ, PdfMagnet
│   ├── forms/               # LeadForm (4-step), InsuranceForm, LoanForm, ContactForm
│   └── admin/AdminDashboard.tsx
├── lib/
│   ├── mongodb.ts           # cached connection
│   ├── models/Lead.ts       # Lead schema (all fields, delivery audit)
│   ├── validations.ts       # zod schemas
│   ├── email.ts             # Resend templates: admin alert, customer confirm, PDF magnet
│   ├── whatsapp.ts          # Cloud API client + lead message formatter
│   ├── google-sheets.ts     # service-account append-row
│   ├── notifyLead.ts        # fan-out with retry + delivery audit
│   ├── apiHelpers.ts        # parseBody, createLeadAndNotify
│   ├── auth.ts              # NextAuth config
│   └── siteConfig.ts
├── public/
│   └── lead-magnet-placeholder.txt   # replace with real PDF at /lead-magnet.pdf
├── types/next-auth.d.ts
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Quick Start

```bash
# 1. Install
npm install

# 2. Configure env
cp .env.example .env.local
# (then fill in every variable — see "Environment Variables" below)

# 3. Run dev server
npm run dev
# → open http://localhost:3000
```

---

## 🔑 Environment Variables

All in `.env.example`. The site degrades gracefully — lead saves to Mongo even if WhatsApp/Sheets aren't configured (delivery audit will mark them `skipped`).

### Required to save leads
- `MONGODB_URI` — MongoDB Atlas connection string
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — `http://localhost:3000` in dev, your prod domain in production
- `ADMIN_EMAIL` + `ADMIN_PASSWORD_HASH` — for admin dashboard login

Generate the password hash:
```bash
node -e "console.log(require('bcryptjs').hashSync('YourStrongPassword123!', 10))"
```

### Required to email leads (Resend)
- `RESEND_API_KEY`
- `EMAIL_FROM` — verified sender (e.g. `Wecare Finserv <noreply@yourdomain.com>`)
- `ADMIN_NOTIFY_EMAIL` — where lead alerts get delivered (comma-separated for multiple)

### Required to WhatsApp leads (Meta Cloud API)
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_ADMIN_NUMBER` — your number, international format, no `+`
- `WHATSAPP_TEMPLATE_NAME` (default: `new_lead_alert`) + `WHATSAPP_TEMPLATE_LANG` (default: `en`)

### Required to back up to Sheets
- `GOOGLE_SHEETS_ID`
- `GOOGLE_SERVICE_ACCOUNT_JSON` *(or)* `GOOGLE_SERVICE_ACCOUNT_JSON_BASE64`

### Public (used in footer, floating buttons, OG tags)
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (no `+`, e.g. `919876543210`)
- `NEXT_PUBLIC_PHONE_NUMBER` (with `+`, e.g. `+919876543210`)
- `NEXT_PUBLIC_CONTACT_EMAIL`

### Optional analytics
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_META_PIXEL_ID`

---

## 🗄️ MongoDB Atlas setup

1. Create a free cluster at https://cloud.mongodb.com.
2. **Database Access** → add a user with read/write.
3. **Network Access** → add `0.0.0.0/0` (or your Vercel IP allowlist for stricter security).
4. Copy the connection string → paste into `MONGODB_URI` (replace `<password>` and append `/wecarefinserv`).
5. Lead documents are stored in the `leads` collection automatically — schema is in `lib/models/Lead.ts`.

---

## 📧 Resend setup

1. Sign up at https://resend.com.
2. Add and verify your sending domain (or use the sandbox `onresend.dev` for testing).
3. Create an API key → paste into `RESEND_API_KEY`.
4. Set `EMAIL_FROM` to a verified sender like `Wecare Finserv <noreply@wecarefinserv.com>`.
5. Lead alerts go to `ADMIN_NOTIFY_EMAIL`. Customers get a branded confirmation reply automatically.

---

## 💬 WhatsApp Cloud API setup

1. Go to https://developers.facebook.com → create an App → **WhatsApp** product.
2. From **API Setup**, copy:
   - **Phone number ID** → `WHATSAPP_PHONE_NUMBER_ID`
   - **Access token** (use a System User permanent token for production) → `WHATSAPP_ACCESS_TOKEN`
3. In **Message Templates**, create a new template (Category: **Utility**):
   - Name: `new_lead_alert`
   - Language: `English (en)`
   - Body (6 variables, in this exact order):
     ```
     New lead received

     Name: {{1}}
     Phone: {{2}}
     Service: {{3}}
     Email: {{4}}
     Pincode: {{5}}
     Timestamp: {{6}}
     ```
4. Wait for Meta approval (usually minutes — up to 24h).
5. The admin must have WhatsApp installed on `WHATSAPP_ADMIN_NUMBER`.
6. The first time you test, send any message from that number to your business number — Meta requires it for testing in early stages. Once the template is approved, alerts work 24x7.

**Twilio alternative**: if you'd rather use Twilio's WhatsApp API, drop in a Twilio client in `lib/whatsapp.ts` — the surrounding orchestrator (`notifyLead.ts`) is provider-agnostic.

---

## 📊 Google Sheets backup setup

1. Create a new Google Sheet → copy its ID from the URL → paste into `GOOGLE_SHEETS_ID`.
2. Rename the first tab to **`Leads`**.
3. Go to https://console.cloud.google.com → create project → enable **Google Sheets API**.
4. Create a **Service Account** → create a JSON key → download.
5. Open the JSON file, copy the entire content into `GOOGLE_SERVICE_ACCOUNT_JSON` (single-line) or base64-encode it into `GOOGLE_SERVICE_ACCOUNT_JSON_BASE64`.
6. **Share your Google Sheet** with the service account's `client_email` (Editor permission). Without this step, writes will 403.
7. Header row is auto-created on the first write.

---

## 🔐 Admin dashboard

- Visit **`/admin`** → redirects to **`/admin/login`**.
- Default credentials: whatever you set in `ADMIN_EMAIL` + `ADMIN_PASSWORD_HASH`.
- Dashboard shows stats (Total / Today / Insurance / Loan), full lead list, filters (q/service/source/status), inline status update, and Excel export.
- Per-channel delivery audit (E / W / S dots) — green = ok, red = failed, grey = skipped, amber = pending. Lets you spot leads that didn't reach all channels.

---

## 📈 Analytics & tracking

`components/AnalyticsScripts.tsx` injects GA4, GTM and Meta Pixel when the env IDs are set.

Custom events fired:
- `lead_submit` (main form, callback, exit popup, etc.) with `source` and `service`
- `whatsapp_click` (floating button)
- `call_button_click`
- `callback_button_click`
- `pdf_download`

GTM users: hook these in GTM as Custom Events to forward to Meta CAPI / GA4 / Ads conversion goals.

---

## 📦 Deployment (Vercel)

1. Push the repo to GitHub.
2. Import the project at https://vercel.com/new.
3. Add **every variable from `.env.example`** under Project Settings → Environment Variables (Production + Preview).
4. Set `NEXTAUTH_URL` to your production URL (e.g. `https://wecarefinserv.com`).
5. Deploy. Vercel automatically sets `NODE_ENV=production` and serves the built site.
6. Add a custom domain → Vercel issues a free SSL cert.
7. After first deploy, visit `/sitemap.xml` and submit it in **Google Search Console**.

### Production checklist
- [ ] All env vars filled in Vercel
- [ ] MongoDB Atlas IP allowlist includes `0.0.0.0/0` (or Vercel IPs)
- [ ] Resend sending domain verified
- [ ] WhatsApp template `new_lead_alert` approved by Meta
- [ ] Google Sheet shared with service-account email
- [ ] Replace `public/lead-magnet-placeholder.txt` with real `public/lead-magnet.pdf`
- [ ] Update `lib/siteConfig.ts` address with your real office address
- [ ] GA4 / GTM / Meta Pixel IDs set
- [ ] Test every lead surface end-to-end → check admin dashboard, email inbox, WhatsApp, Sheet

---

## 🧪 Testing locally

```bash
# Hit each API:
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","mobile":"9876543210","email":"t@example.com","address":"123 St","city":"Mumbai","state":"MH","pincode":"400001","service":"Personal Loan"}'

# Then visit /admin to verify the lead appears.
```

---

## 🔒 Security notes

- API routes use Zod for input validation (`lib/validations.ts`) — invalid input returns 422.
- Admin routes are gated by NextAuth `getServerSession`.
- Passwords are bcrypt-hashed (`ADMIN_PASSWORD_HASH`).
- `delivery.errors` array captures third-party failures without leaking them to the user.
- `/admin` and `/api/admin/*` are disallowed in `robots.txt`.
- CSRF protection is built into NextAuth credentials flow.

---

## 📞 Lead flow (end to end)

```
Visitor → lead form / WhatsApp / callback / PDF / exit popup / contact
  → POST /api/<source>
  → Zod validation
  → MongoDB.save (awaited)
  → fan-out (parallel, retry x3, fire-and-forget):
       ├─ Resend → admin email + customer confirmation
       ├─ WhatsApp Cloud API → admin alert (template)
       └─ Google Sheets → append row
  → delivery audit written back to Lead doc
  → Admin sees lead in /admin instantly
```

No lead is ever lost: the DB write is awaited, the user gets a success response only after the lead is persisted, and any channel failure is logged on the lead itself (not silently dropped).

---

## 🛠️ Customisation

- **Brand colours**: edit `tailwind.config.ts` → `colors.brand` / `colors.accent`.
- **Service list**: edit `lib/siteConfig.ts` → `SERVICES` and `lib/models/Lead.ts` → `LEAD_SERVICES`.
- **Site info / footer**: edit `lib/siteConfig.ts` → `SITE`.
- **FAQ**: edit `components/sections/FAQ.tsx`.
- **Testimonials**: edit `components/sections/Testimonials.tsx`.
- **PDF magnet**: replace `public/lead-magnet.pdf` (create a real PDF using Canva/Acrobat with the 7 topics).

---

## 📄 License

Proprietary © Wecare Finserv. All rights reserved.
