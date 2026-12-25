import { isDatabaseConnected } from '../config/db.js';
import { env } from '../config/env.js';
import { HttpError } from '../middleware/errorHandler.js';
import { INQUIRY_TOPICS, Inquiry } from '../models/Inquiry.js';
import { saveLocalInquiry } from '../utils/localInquiryStore.js';
import { validateInquiryPayload } from '../utils/validate.js';

export function getInquiryTopics(_req, res) {
  res.status(200).json({
    success: true,
    data: INQUIRY_TOPICS,
  });
}

export async function createInquiry(req, res, next) {
  try {
    const validation = validateInquiryPayload(req.body);
    if (!validation.valid) {
      throw new HttpError(
        400,
        'VALIDATION_ERROR',
        'Please check the highlighted fields and try again.',
        validation.errors
      );
    }

    if (isDatabaseConnected()) {
      const saved = await Inquiry.create(validation.data);
      return res.status(201).json({
        success: true,
        meta: { storage: 'mongodb' },
        data: {
          id: saved._id,
          topic: saved.topic,
          createdAt: saved.createdAt,
          message: 'Message sent and saved to MongoDB.',
        },
      });
    }

    const isServerless = Boolean(
      process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME
    );

    if (!env.isProduction && !env.mongoUri && !isServerless) {
      const saved = await saveLocalInquiry(validation.data);
      return res.status(201).json({
        success: true,
        meta: { storage: 'local-file' },
        data: {
          id: saved.id,
          topic: saved.topic,
          createdAt: saved.createdAt,
          message:
            'Message saved locally (dev fallback). Set MONGODB_URI in server/.env to store messages in MongoDB.',
        },
      });
    }

    throw new HttpError(
      503,
      'DATABASE_UNAVAILABLE',
      isServerless
        ? 'Database is not connected yet. Add MONGODB_URI in Netlify Environment Variables, or email rajeevdas766@gmail.com directly.'
        : 'The message database is currently offline. Please email rajeevdas766@gmail.com directly.'
    );
  } catch (error) {
    next(error);
  }
}
