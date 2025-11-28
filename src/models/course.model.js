import { Schema, model } from 'mongoose';

const scheduleSchema = new Schema(
  {
    dayOfWeek: { type: String, required: true },
    time: { type: String, required: true }
  },
  { _id: false }
);

const courseSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    schedule: scheduleSchema,
    deletedAt: { type: Date, default: null }
  },
  {
    timestamps: true
  }
);

export const Course = model('Course', courseSchema);
