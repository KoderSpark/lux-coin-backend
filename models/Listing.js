import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: [
                'Islands',
                'Luxury Cars',
                'Chartered Flights',
                'Helicopters',
                'Luxury Watches',
            ],
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
        },
        priceOnApplication: {
            type: Boolean,
            default: false,
        },
        status: {
            type: String,
            enum: ['draft', 'active', 'sold', 'hidden'],
            default: 'draft',
        },
        isFeatured: {
            type: Boolean,
            default: false,
        },
        images: [
            {
                url: String,
                publicId: String,
                order: Number,
                isPrimary: Boolean,
            },
        ],
        specifications: {
            type: Map,
            of: String,
        },
    },
    { timestamps: true }
);

const Listing = mongoose.model('Listing', listingSchema);
export default Listing;
