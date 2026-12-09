import { Router } from 'express';
import {
  createEnquiry,
  enquiryValidationRules,
  updatePendingEmailStatus,
} from '../controllers/enquiryController.js';
import { createEnquiryRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = Router();
const enquiryLimiter = createEnquiryRateLimiter();

router.post('/', enquiryLimiter, enquiryValidationRules, createEnquiry);
router.patch('/:id/email-status', enquiryLimiter, updatePendingEmailStatus);

export default router;
