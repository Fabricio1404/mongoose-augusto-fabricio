import { Schema, model } from 'mongoose';

const studentProfileSchema = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
      unique: true
    },
    dni: { type: String, required: true, unique: true },
    birthDate: { type: Date, required: true }
  },
  {
    timestamps: true
  }
);

export const StudentProfile = model('StudentProfile', studentProfileSchema);
