import InviteCode from '../models/InviteCode.js';

const generateRandomCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'LUX-';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

export const getInviteCodes = async (req, res) => {
    try {
        const codes = await InviteCode.find({}).sort({ createdAt: -1 });
        res.json(codes);
    } catch (error) {
        res.status(500).json({ error: 'Server error fetching invite codes' });
    }
};

export const generateInviteCodes = async (req, res) => {
    try {
        const { quantity = 1, usageLimit, expiryDate, notes } = req.body;
        if (quantity < 1 || quantity > 50) {
            return res.status(400).json({ error: 'Quantity must be between 1 and 50' });
        }

        const newCodes = [];
        for (let i = 0; i < quantity; i++) {
            let unique = false;
            let code;
            while (!unique) {
                code = generateRandomCode();
                const existing = await InviteCode.findOne({ code });
                if (!existing) unique = true;
            }

            newCodes.push({
                code,
                usageLimit: usageLimit || 1,
                expiryDate: expiryDate || null,
                notes: notes || '',
            });
        }

        const createdCodes = await InviteCode.insertMany(newCodes);
        res.status(201).json(createdCodes);
    } catch (error) {
        res.status(500).json({ error: 'Server error generating invite codes' });
    }
};

export const updateInviteCode = async (req, res) => {
    try {
        const { status, usageLimit, expiryDate, notes } = req.body;

        // We only update status to toggle. Don't allow changing the code itself
        const code = await InviteCode.findByIdAndUpdate(
            req.params.id,
            { $set: { status, usageLimit, expiryDate, notes } },
            { new: true, runValidators: true }
        );

        if (!code) return res.status(404).json({ error: 'Invite code not found' });
        res.json(code);
    } catch (error) {
        res.status(500).json({ error: 'Server error updating invite code' });
    }
};

export const deleteInviteCode = async (req, res) => {
    try {
        const code = await InviteCode.findByIdAndDelete(req.params.id);
        if (!code) return res.status(404).json({ error: 'Invite code not found' });
        res.json({ message: 'Invite code removed' });
    } catch (error) {
        res.status(500).json({ error: 'Server error deleting invite code' });
    }
};
