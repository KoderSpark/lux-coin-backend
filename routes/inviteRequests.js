import express from 'express';
import {
    createInviteRequest,
    getInviteRequests
} from '../controllers/inviteRequestController.js';
import protectAdmin from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(createInviteRequest);

router.route('/admin')
    .get(protectAdmin, getInviteRequests);

export default router;
