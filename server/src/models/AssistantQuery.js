import mongoose from 'mongoose';

const assistantQuerySchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1200,
    },
    jumpSection: {
      type: String,
      trim: true,
      default: '#projects',
    },
    source: {
      type: String,
      enum: ['inline', 'drawer'],
      default: 'inline',
    },
  },
  { timestamps: true }
);

assistantQuerySchema.index({ createdAt: -1 });

export const AssistantQuery = mongoose.model('AssistantQuery', assistantQuerySchema);
