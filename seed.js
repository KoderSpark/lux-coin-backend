import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import Admin from './models/Admin.js';
import InviteCode from './models/InviteCode.js';
import Listing from './models/Listing.js';
import Inquiry from './models/Inquiry.js';
import UserSession from './models/UserSession.js';
import connectDB from './config/db.js';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();
        //database conntection

        // Clear all existing data
        await Admin.deleteMany({});
        await InviteCode.deleteMany({});
        await Listing.deleteMany({});
        await Inquiry.deleteMany({});
        await UserSession.deleteMany({});

        console.log('Existing DB collections cleared.');

        // 1. Create Admin
        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash('Admin@1234', salt);

        await Admin.create({
            email: 'admin@luxcoin.com',
            passwordHash,
        });
        console.log('Admin user created: admin@luxcoin.com');

        // 2. Create Invite Codes
        const inviteCodes = [
            { code: 'LUX-ALPHA', usageLimit: 1, status: 'active' },
            { code: 'LUX-BETA', usageLimit: 1, status: 'active' },
            { code: 'LUX-GAMMA', usageLimit: 1, status: 'active' },
            { code: 'LUX-DELTA', usageLimit: 1, status: 'active' },
            { code: 'LUX-OMEGA', usageLimit: 1, status: 'active' },
        ];
        await InviteCode.insertMany(inviteCodes);
        console.log('5 Invite Codes created.');

        // 3. Create Sample Listings
        const listings = [
            {
                title: 'Nukudrati Island Retreat',
                category: 'Islands',
                description: '<p>A pristine, untouched private island offering unparalleled luxury and seclusion in the heart of the Pacific. It spans 50 acres with white sand beaches, ready for development of a personal estate or ultra-luxury boutique resort.</p>',
                price: 15000000,
                status: 'active',
                isFeatured: true,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485573/samples/landscapes/beach-boat.jpg', publicId: 'sample1', order: 0, isPrimary: true }],
                specifications: { "Size": "50 Acres", "Location": "Fiji", "Accessibility": "Seaplane/Boat" },
            },
            {
                title: 'Isola Santa Cristina',
                category: 'Islands',
                description: '<p>A rare private island located in the Venetian Lagoon, Italy. This historic island features an expansive villa, private boat docks, and flourishing vineyards. Immerse yourself in the timeless elegance of Venice from your exclusive sanctuary.</p>',
                priceOnApplication: true,
                status: 'active',
                isFeatured: false,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485572/samples/landscapes/nature-mountains.jpg', publicId: 'sample2', order: 0, isPrimary: true }],
                specifications: { "Size": "25 Acres", "Location": "Venice, Italy", "Structures": "Historic Villa, Dock" },
            },
            {
                title: 'Bugatti Chiron Super Sport',
                category: 'Luxury Cars',
                description: '<p>Experience the pinnacle of automotive engineering with the Bugatti Chiron Super Sport. This masterpiece delivers blistering speeds and uncompromising luxury, tailored for the most discerning automotive enthusiast.</p>',
                price: 3800000,
                status: 'active',
                isFeatured: true,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485571/samples/landscapes/architecture-signs.jpg', publicId: 'sample3', order: 0, isPrimary: true }],
                specifications: { "Engine": "8.0L Quad-Turbo W16", "Power": "1578 hp", "Top Speed": "273 mph", "Year": "2023" },
            },
            {
                title: 'Rolls-Royce Phantom Series VIII',
                category: 'Luxury Cars',
                description: '<p>The definitive luxury automobile. The Rolls-Royce Phantom offers a magic carpet ride, whisper-quiet cabin, and unparalleled craftsmanship. Fully bespoke interior finished in Arctic White leather with Starlight headliner.</p>',
                price: 550000,
                status: 'active',
                isFeatured: false,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485548/samples/people/boy-snow-hoodie.jpg', publicId: 'sample4', order: 0, isPrimary: true }],
                specifications: { "Engine": "6.75L Twin-Turbo V12", "Color": "Midnight Sapphire", "Interior": "Arctic White Leather" },
            },
            {
                title: 'Patek Philippe Grand Complications',
                category: 'Luxury Watches',
                description: '<p>A remarkable masterpiece of horology. This Patek Philippe features a minute repeater, tourbillon, and retrograde perpetual calendar, housed in a stunning platinum case. An essential addition to any serious collection.</p>',
                priceOnApplication: true,
                status: 'active',
                isFeatured: false,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485552/samples/animals/reindeer.jpg', publicId: 'sample5', order: 0, isPrimary: true }],
                specifications: { "Brand": "Patek Philippe", "Material": "Platinum", "Complications": "Minute Repeater, Tourbillon" },
            },
            {
                title: 'Audemars Piguet Royal Oak Offshore',
                category: 'Luxury Watches',
                description: '<p>A bold and distinctive sports watch. The Royal Oak Offshore features a robust rose gold case, intricate chronograph functions, and the iconic octagonal bezel. Perfectly balances sporty elegance with serious luxury.</p>',
                price: 85000,
                status: 'active',
                isFeatured: false,
                images: [{ url: 'https://res.cloudinary.com/demo/image/upload/v1644485554/samples/food/pot-mussels.jpg', publicId: 'sample6', order: 0, isPrimary: true }],
                specifications: { "Brand": "Audemars Piguet", "Material": "18k Rose Gold", "Movement": "Automatic Chronograph" },
            }
        ];

        await Listing.insertMany(listings);
        console.log('6 Sample Listings created.');

        console.log('Data successfully seeded!');
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error.message}`);
        process.exit(1);
    }
};

seedData();
