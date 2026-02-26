import express from 'express';
import {
    createInquiry,
    getInquiries,
    updateInquiryStatus
} from '../controllers/inquiryController.js';
import protectAdmin from '../middleware/authMiddleware.js';
import protectSession from '../middleware/sessionMiddleware.js';

const router = express.Router();

router.post('/', protectSession, createInquiry);

router.get('/admin', protectAdmin, getInquiries);
router.patch('/admin/:id', protectAdmin, updateInquiryStatus);

export default router;
