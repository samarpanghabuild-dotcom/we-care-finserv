export const LEAD_SOURCES = [
  'main-form',
  'insurance-quote',
  'loan-application',
  'callback',
  'exit-popup',
  'pdf-download',
  'contact',
] as const;

export const LEAD_SERVICES = [
  'Mediclaim Insurance',
  'Health Insurance',
  'Personal Loan',
  'Business Loan',
  'Car Loan',
  'Vehicle Loan',
  'Used Car Loan',
] as const;

export const LEAD_STATUSES = ['new', 'contacted', 'converted', 'rejected'] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number];
export type LeadService = (typeof LEAD_SERVICES)[number];
export type LeadStatus = (typeof LEAD_STATUSES)[number];
