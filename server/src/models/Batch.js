import mongoose from 'mongoose';

const batchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    program: { type: String, required: true, trim: true },
    medium: { type: String, default: 'Hindi & English Medium' },
    mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], default: 'Offline' },
    days: { type: String, default: 'Mon – Sat' },
    timing: { type: String, required: true },
  },
  { timestamps: true }
);

export const Batch = mongoose.model('Batch', batchSchema);
