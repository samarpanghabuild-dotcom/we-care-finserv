import mongoose, { Schema, InferSchemaType, Model } from 'mongoose';
import { LEAD_SOURCES, LEAD_SERVICES, LEAD_STATUSES } from '../constants';

export { LEAD_SOURCES, LEAD_SERVICES, LEAD_STATUSES };

const LeadSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    mobile: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, index: true },
    dob: { type: String, default: '' },
    age: { type: Number, default: null },
    gender: { type: String, enum: ['Male', 'Female', 'Other', ''], default: '' },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
    service: { type: String, enum: [...LEAD_SERVICES, ''], default: '' },
    message: { type: String, default: '' },

    existingInsurance: { type: String, enum: ['Yes', 'No', ''], default: '' },
    sumInsured: { type: String, default: '' },
    familyMembers: { type: String, default: '' },
    occupation: { type: String, default: '' },

    employmentType: { type: String, default: '' },
    monthlyIncome: { type: String, default: '' },
    existingLoans: { type: String, default: '' },
    loanAmount: { type: String, default: '' },
    loanType: { type: String, default: '' },
    cibilScore: { type: String, default: '' },

    source: { type: String, enum: LEAD_SOURCES, required: true, index: true },
    status: { type: String, enum: LEAD_STATUSES, default: 'new', index: true },

    delivery: {
      email: { type: String, enum: ['ok', 'failed', 'skipped', 'pending'], default: 'pending' },
      whatsapp: { type: String, enum: ['ok', 'failed', 'skipped', 'pending'], default: 'pending' },
      sheets: { type: String, enum: ['ok', 'failed', 'skipped', 'pending'], default: 'pending' },
      errors: { type: [String], default: [] },
    },

    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
  },
  { timestamps: true }
);

LeadSchema.index({ createdAt: -1 });

export type LeadDoc = InferSchemaType<typeof LeadSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
};

export const Lead: Model<LeadDoc> =
  (mongoose.models.Lead as Model<LeadDoc>) || mongoose.model<LeadDoc>('Lead', LeadSchema);
