import { isDatabaseConnected } from '../config/db.js';
import { AssistantQuery } from '../models/AssistantQuery.js';
import { HttpError } from '../middleware/errorHandler.js';
import { matchAssistantAnswer } from '../utils/assistantMatcher.js';
import { validateAssistantPayload } from '../utils/validate.js';
import { loadPortfolioDocument } from './portfolioController.js';

export async function askAssistant(req, res, next) {
  try {
    const validation = validateAssistantPayload(req.body);
    if (!validation.valid) {
      throw new HttpError(400, 'VALIDATION_ERROR', 'Please enter a valid question.', validation.errors);
    }

    const { question, source } = validation.data;
    const { source: dataSource, document } = await loadPortfolioDocument();
    const reply = matchAssistantAnswer(question, document);

    let logged = false;
    if (isDatabaseConnected()) {
      await AssistantQuery.create({
        question,
        answer: reply.answer,
        jumpSection: reply.jump,
        source,
      });
      logged = true;
    }

    res.status(200).json({
      success: true,
      meta: { dataSource, logged },
      data: {
        question,
        answer: reply.answer,
        jump: reply.jump,
        jumpLabel: reply.jumpLabel,
      },
    });
  } catch (error) {
    next(error);
  }
}
