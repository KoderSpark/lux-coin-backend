import mongoose from 'mongoose';

const userSessionSchema = new mongoose.Schema({
    sessionToken: {
        type: String,
        unique: true,
        required: true,
    },
    inviteCodeUsed: {
        type: String,
    },
    ipAddress: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 86400, // TTL index: 24 hours (86400 seconds)
    },
});

const UserSession = mongoose.model('UserSession', userSessionSchema);
export default UserSession;
