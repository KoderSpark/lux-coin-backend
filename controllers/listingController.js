import Listing from '../models/Listing.js';

export const getListings = async (req, res) => {
    try {
        const { category, search, featured } = req.query;
        let query = { status: 'active' };

        if (category) query.category = category;
        if (featured === 'true') query.isFeatured = true;
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const listings = await Listing.find(query).sort({ createdAt: -1 });
        res.json(listings);
    } catch (error) {
        res.status(500).json({ error: 'Server error fetching listings' });
    }
};

export const getListingById = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing || (listing.status !== 'active' && listing.status !== 'sold')) {
            return res.status(404).json({ error: 'Listing not found' });
        }
        res.json(listing);
    } catch (error) {
        res.status(500).json({ error: 'Server error fetching listing' });
    }
};

export const getAdminListings = async (req, res) => {
    try {
        const listings = await Listing.find({}).sort({ createdAt: -1 });
        res.json(listings);
    } catch (error) {
        res.status(500).json({ error: 'Server error fetching admin listings' });
    }
};

export const createListing = async (req, res) => {
    try {
        const listing = new Listing(req.body);
        const createdListing = await listing.save();
        res.status(201).json(createdListing);
    } catch (error) {
        res.status(500).json({ error: 'Server error creating listing' });
    }
};

export const updateListing = async (req, res) => {
    try {
        const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!listing) return res.status(404).json({ error: 'Listing not found' });
        res.json(listing);
    } catch (error) {
        res.status(500).json({ error: 'Server error updating listing' });
    }
};

export const deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findByIdAndDelete(req.params.id);
        if (!listing) return res.status(404).json({ error: 'Listing not found' });
        res.json({ message: 'Listing removed' });
    } catch (error) {
        res.status(500).json({ error: 'Server error deleting listing' });
    }
};

export const updateListingStatus = async (req, res) => {
    try {
        const { status, isFeatured } = req.body;
        let updateFields = {};
        if (status !== undefined) updateFields.status = status;
        if (isFeatured !== undefined) updateFields.isFeatured = isFeatured;

        const listing = await Listing.findByIdAndUpdate(req.params.id, updateFields, { new: true });
        if (!listing) return res.status(404).json({ error: 'Listing not found' });
        res.json(listing);
    } catch (error) {
        res.status(500).json({ error: 'Server error updating status' });
    }
};
