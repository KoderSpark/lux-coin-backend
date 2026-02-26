import express from 'express';
import {
    getInviteCodes,
    generateInviteCodes,
    updateInviteCode,
    deleteInviteCode
} from '../controllers/inviteCodeController.js';
import protectAdmin from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protectAdmin); // Protect all routes

router.route('/')
    .get(getInviteCodes)
    .post(generateInviteCodes);

router.route('/:id')
    .patch(updateInviteCode)
    .delete(deleteInviteCode);

export default router;
