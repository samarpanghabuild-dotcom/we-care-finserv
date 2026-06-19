export const SITE = {
  name: 'Wecare Finserv',
  legalName: 'Wecare Finserv',
  tagline: 'Insurance & Loan Solutions in Minutes',
  description:
    'Wecare Finserv helps you compare and apply for Mediclaim & Health Insurance, Personal Loans, Business Loans, Car Loans and Vehicle Finance with expert end-to-end support.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://wecarefinserv.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210',
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919876543210',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@wecarefinserv.com',
  address: {
    street: 'Wecare Finserv Office',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411001',
    country: 'India',
  },
  social: {
    facebook: 'https://facebook.com/wecarefinserv',
    instagram: 'https://instagram.com/wecarefinserv',
    linkedin: 'https://linkedin.com/company/wecarefinserv',
    twitter: 'https://twitter.com/wecarefinserv',
  },
  whatsappPrefill:
    'Hi Wecare Finserv, I am interested in your Insurance and Loan services. Please contact me.',
} as const;

export const SERVICES = [
  {
    slug: 'mediclaim-insurance',
    title: 'Mediclaim Insurance',
    short: 'Comprehensive hospitalisation cover for you and your family.',
    icon: 'shield',
    category: 'insurance',
  },
  {
    slug: 'health-insurance',
    title: 'Health Insurance',
    short: 'Cashless treatment at 10,000+ network hospitals across India.',
    icon: 'heart-pulse',
    category: 'insurance',
  },
  {
    slug: 'personal-loan',
    title: 'Personal Loan',
    short: 'Quick personal loans up to ₹40 Lakh with minimal paperwork.',
    icon: 'wallet',
    category: 'loan',
  },
  {
    slug: 'business-loan',
    title: 'Business Loan',
    short: 'Working-capital & expansion funding for SMEs and MSMEs.',
    icon: 'briefcase',
    category: 'loan',
  },
  {
    slug: 'car-loan',
    title: 'Car Loan',
    short: 'New car financing at the best interest rates in India.',
    icon: 'car',
    category: 'loan',
  },
  {
    slug: 'vehicle-loan',
    title: 'Vehicle Loan',
    short: 'Two-wheeler and commercial vehicle finance, fast approvals.',
    icon: 'truck',
    category: 'loan',
  },
  {
    slug: 'used-car-loan',
    title: 'Used Car Loan',
    short: 'Pre-owned car loans up to 90% of valuation, hassle-free.',
    icon: 'car-front',
    category: 'loan',
  },
] as const;
