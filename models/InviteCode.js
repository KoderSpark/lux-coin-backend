import mongoose from 'mongoose';

const inviteCodeSchema = new mongoose.Schema({
    code: {
        type: String,
        unique: true,
        required: true,
        uppercase: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ['active', 'disabled', 'expired'],
        default: 'active',
    },
    usageLimit: {
        type: Number,
        default: 1,
    },
    usageCount: {
        type: Number,
        default: 0,
    },
    expiryDate: {
        type: Date,
    },
    notes: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const InviteCode = mongoose.model('InviteCode', inviteCodeSchema);
export default InviteCode;
