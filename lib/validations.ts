import { z } from 'zod';
import { LEAD_SERVICES } from './constants';

const indianMobile = z
  .string()
  .trim()
  .regex(/^(\+?91)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

const pincode = z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode');

export const mainLeadSchema = z.object({
  name: z.string().trim().min(2, 'Name is too short'),
  mobile: indianMobile,
  email: z.string().trim().email('Enter a valid email'),
  dob: z.string().optional().default(''),
  age: z.coerce.number().int().min(18).max(99).optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  address: z.string().trim().min(3, 'Address is required'),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  pincode,
  service: z.enum(LEAD_SERVICES),
  message: z.string().optional().default(''),
});

export const insuranceSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
  email: z.string().trim().email(),
  dob: z.string().optional().default(''),
  age: z.coerce.number().int().min(1).max(99),
  gender: z.enum(['Male', 'Female', 'Other']),
  address: z.string().trim().min(3),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  pincode,
  existingInsurance: z.enum(['Yes', 'No']),
  sumInsured: z.string().trim().min(1),
  familyMembers: z.string().trim().min(1),
  occupation: z.string().trim().min(2),
});

export const loanSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
  email: z.string().trim().email(),
  address: z.string().trim().min(3),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  pincode,
  employmentType: z.string().trim().min(2),
  monthlyIncome: z.string().trim().min(1),
  existingLoans: z.string().optional().default(''),
  loanAmount: z.string().trim().min(1),
  loanType: z.enum(['Personal Loan', 'Business Loan', 'Car Loan', 'Vehicle Loan', 'Used Car Loan']),
  cibilScore: z.string().optional().default(''),
});

export const callbackSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
  service: z.string().trim().min(2),
});

export const exitPopupSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
});

export const pdfDownloadSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
  email: z.string().trim().email(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2),
  mobile: indianMobile,
  email: z.string().trim().email(),
  message: z.string().trim().min(5, 'Message is too short'),
});

export type MainLeadInput = z.infer<typeof mainLeadSchema>;
export type InsuranceInput = z.infer<typeof insuranceSchema>;
export type LoanInput = z.infer<typeof loanSchema>;
export type CallbackInput = z.infer<typeof callbackSchema>;
export type ExitPopupInput = z.infer<typeof exitPopupSchema>;
export type PdfDownloadInput = z.infer<typeof pdfDownloadSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
