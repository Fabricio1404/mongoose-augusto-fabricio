import { Schema, model } from 'mongoose';

const addressSchema = new Schema(
  {
    street: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true }
  },
  { _id: false }
);

const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    address: addressSchema,
    profile: {
      type: Schema.Types.ObjectId,
      ref: 'StudentProfile',
      unique: true,
      sparse: true
    },
    deletedAt: { type: Date, default: null }
  },
  {
    timestamps: true
  }
);

export const Student = model('Student', studentSchema);
