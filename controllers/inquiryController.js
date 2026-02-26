import Inquiry from '../models/Inquiry.js';
import Listing from '../models/Listing.js';
import sendEmail from '../utils/sendEmail.js';

export const createInquiry = async (req, res) => {
    try {
        const { listingId, name, email, phone, country, requestType, message, preferredContact } = req.body;

        const listing = await Listing.findById(listingId);
        if (!listing) return res.status(404).json({ error: 'Listing not found' });

        const inquiry = await Inquiry.create({
            listingId,
            listingTitle: listing.title,
            name,
            email,
            phone,
            country,
            requestType,
            message,
            preferredContact,
        });

        // Send email notification to Admin asynchronously
        if (process.env.ADMIN_NOTIFICATION_EMAIL) {
            sendEmail({
                email: process.env.ADMIN_NOTIFICATION_EMAIL,
                subject: `New ${requestType} for ${listing.title}`,
                message: `You have received a new ${requestType} from ${name} (${email}) for the listing: ${listing.title}.\n\nMessage:\n${message}`,
                html: `<p>You have received a new <strong>${requestType}</strong> from <strong>${name}</strong> (${email}) for the listing: <strong>${listing.title}</strong>.</p><p>Message:<br/>${message}</p>`,
            }).catch(err => console.error('Failed to send admin notification email', err));
        }

        res.status(201).json(inquiry);
    } catch (error) {
        res.status(500).json({ error: 'Server error submitting inquiry' });
    }
};

export const getInquiries = async (req, res) => {
    try {
        const { status, listingId } = req.query;
        let query = {};

        if (status) query.status = status;
        if (listingId) query.listingId = listingId;

        const inquiries = await Inquiry.find(query).sort({ createdAt: -1 }).populate('listingId', 'title category');
        res.json(inquiries);
    } catch (error) {
        res.status(500).json({ error: 'Server error fetching inquiries' });
    }
};

export const updateInquiryStatus = async (req, res) => {
    try {
        const { status, adminNotes } = req.body;
        let updateFields = {};
        if (status) updateFields.status = status;
        if (adminNotes !== undefined) updateFields.adminNotes = adminNotes;

        const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, updateFields, { new: true });

        if (!inquiry) return res.status(404).json({ error: 'Inquiry not found' });
        res.json(inquiry);
    } catch (error) {
        res.status(500).json({ error: 'Server error updating inquiry' });
    }
};
