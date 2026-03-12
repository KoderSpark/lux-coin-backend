import mongoose from 'mongoose';

const inviteRequestSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name']
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number']
    },
    email: {
        type: String,
        required: [true, 'Please provide an email address'],
        match: [
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            'Please provide a valid email'
        ]
    },
    why: {
        type: String,
        default: ''
    },
    occupation: {
        type: String,
        required: [true, 'Please provide an occupation']
    },
    status: {
        type: String,
        enum: ['pending', 'reviewed', 'approved', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});

export default mongoose.model('InviteRequest', inviteRequestSchema);
