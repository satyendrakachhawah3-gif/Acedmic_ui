import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    chapter: { type: String, default: 'Module 1' },
    title: { type: String, required: true, trim: true },
    duration: { type: String, default: 'Self-paced' },
    videoUrl: { type: String, default: '' },
    notesUrl: { type: String, default: '' },
  },
  { _id: true }
);

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, index: true },
    category: {
      type: String,
      enum: ['school', 'english', 'technology', 'data-engineering'],
      required: true,
    },
    medium: { type: String, default: 'Hindi & English Medium' },
    mode: { type: String, default: 'Online & Offline' },
    level: { type: String, default: 'All Levels' },
    description: { type: String, required: true },
    liveClassUrl: { type: String, default: '' },
    lessons: [lessonSchema],
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
