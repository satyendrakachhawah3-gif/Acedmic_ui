import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true },
    parentName: { type: String, trim: true, default: '' },
    mobileNumber: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: '' },
    course: { type: String, required: true },
    medium: { type: String, default: 'English Medium' },
    learningMode: { type: String, default: 'Online' },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'enrolled', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
