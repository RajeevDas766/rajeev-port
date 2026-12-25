import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import { getPortfolio, getProjects, getSkills } from '../controllers/portfolioController.js';
import { askAssistant } from '../controllers/assistantController.js';
import { createInquiry, getInquiryTopics } from '../controllers/inquiryController.js';
import { assistantLimiter, inquiryLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/health', getHealth);
router.get('/portfolio', getPortfolio);
router.get('/projects', getProjects);
router.get('/skills', getSkills);
router.post('/assistant/ask', assistantLimiter, askAssistant);
router.get('/inquiries/topics', getInquiryTopics);
router.post('/inquiries', inquiryLimiter, createInquiry);

export default router;
