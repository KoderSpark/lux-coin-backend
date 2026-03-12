import InviteRequest from '../models/InviteRequest.js';

// @desc    Create new invite request
// @route   POST /api/invite-requests
// @access  Public
export const createInviteRequest = async (req, res) => {
    try {
        const { name, phone, email, why, occupation } = req.body;

        const request = await InviteRequest.create({
            name,
            phone,
            email,
            why,
            occupation
        });

        res.status(201).json({
            success: true,
            data: request
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ error: messages.join(', ') });
        }
        res.status(500).json({ error: 'Server Error' });
    }
};

// @desc    Get all invite requests
// @route   GET /api/invite-requests
// @access  Private/Admin
export const getInviteRequests = async (req, res) => {
    try {
        const requests = await InviteRequest.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: requests
        });
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};
