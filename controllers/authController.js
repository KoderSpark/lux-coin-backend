import Admin from '../models/Admin.js';
import InviteCode from '../models/InviteCode.js';
import UserSession from '../models/UserSession.js';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import generateAdminToken from '../utils/generateToken.js';

// @desc    Admin Login
// @route   POST /api/admin/login
// @access  Public
export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (admin && (await bcrypt.compare(password, admin.passwordHash))) {
            admin.lastLogin = Date.now();
            await admin.save();

            res.json({
                _id: admin._id,
                email: admin.email,
                token: generateAdminToken(admin._id),
            });
        } else {
            res.status(401).json({ error: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// @desc    Get logged in admin info
// @route   GET /api/admin/me
// @access  Private
export const getAdminProfile = async (req, res) => {
    try {
        const admin = await Admin.findById(req.admin._id).select('-passwordHash');
        if (admin) {
            res.json(admin);
        } else {
            res.status(404).json({ error: 'Admin not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// @desc    Validate invite code and get session token
// @route   POST /api/validate-code
// @access  Public
export const validateInviteCode = async (req, res) => {
    try {
        const { code } = req.body;
        if (!code) {
            return res.status(400).json({ error: 'Invite code is required' });
        }

        const inviteCode = await InviteCode.findOne({ code: code.toUpperCase() });

        if (!inviteCode) {
            return res.status(404).json({ error: 'Invalid invite code' });
        }

        if (inviteCode.status !== 'active') {
            return res.status(400).json({ error: 'Invite code is strictly inactive or disabled' });
        }

        if (inviteCode.expiryDate && new Date() > new Date(inviteCode.expiryDate)) {
            inviteCode.status = 'expired';
            await inviteCode.save();
            return res.status(400).json({ error: 'Invite code has expired' });
        }

        if (inviteCode.usageCount >= inviteCode.usageLimit) {
            return res.status(400).json({ error: 'Invite code usage limit reached' });
        }

        // Valid code, generate session token
        inviteCode.usageCount += 1;
        await inviteCode.save();

        const sessionToken = crypto.randomBytes(32).toString('hex');

        // Create new session valid for 24 hours (enforced by TTL index)
        const newSession = await UserSession.create({
            sessionToken,
            inviteCodeUsed: code.toUpperCase(),
            ipAddress: req.ip,
        });

        res.json({ sessionToken });
    } catch (error) {
        res.status(500).json({ error: 'Server error validation' });
    }
};
