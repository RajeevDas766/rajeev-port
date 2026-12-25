import mongoose from 'mongoose';

const ALLOWED_TOPICS = ['Full-time role', 'Freelance project', 'Collaboration', 'General'];

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    topic: {
      type: String,
      enum: ALLOWED_TOPICS,
      default: 'General',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
  },
  { timestamps: true }
);

inquirySchema.index({ createdAt: -1 });

export const INQUIRY_TOPICS = ALLOWED_TOPICS;
export const Inquiry = mongoose.model('Inquiry', inquirySchema);
