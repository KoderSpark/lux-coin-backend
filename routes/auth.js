import express from 'express';
import { loginAdmin, getAdminProfile, validateInviteCode } from '../controllers/authController.js';
import protectAdmin from '../middleware/authMiddleware.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const validateCodeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // limit each IP to 10 requests per windowMs
    message: { error: 'Too many requests from this IP, please try again after 15 minutes' }
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { error: 'Too many login attempts, please try again' }
});

router.post('/admin/login', loginLimiter, loginAdmin);
router.get('/admin/me', protectAdmin, getAdminProfile);
router.post('/validate-code', validateCodeLimiter, validateInviteCode);

export default router;
