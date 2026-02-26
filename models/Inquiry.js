import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
    {
        listingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
            required: true,
        },
        listingTitle: {
            type: String,
        },
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
        },
        country: {
            type: String,
            required: true,
        },
        requestType: {
            type: String,
            enum: ['enquiry', 'purchase'],
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        preferredContact: {
            type: String,
            enum: ['email', 'phone', 'whatsapp'],
        },
        status: {
            type: String,
            enum: ['new', 'reviewed', 'in-progress', 'closed'],
            default: 'new',
        },
        adminNotes: {
            type: String,
        },
    },
    { timestamps: true }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
