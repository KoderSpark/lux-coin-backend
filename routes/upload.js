import express from 'express';
import multer from 'multer';
import cloudinary from '../config/cloudinary.js';
import protectAdmin from '../middleware/authMiddleware.js';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Define a temporary path and ensure the uploads folder exists
const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer configured to save to a local temporary folder
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, uploadDir);
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

router.post('/', protectAdmin, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image provided' });
        }

        const { path: tempPath } = req.file;

        const result = await cloudinary.uploader.upload(tempPath, {
            folder: 'luxcoin_listings',
            use_filename: true,
        });

        // Delete temp file asynchronously
        fs.unlink(tempPath, (err) => {
            if (err) console.error('Error deleting temp uploaded file', err);
        });

        res.status(200).json({
            url: result.secure_url,
            publicId: result.public_id,
        });
    } catch (error) {
        console.error('Error uploading to Cloudinary:', error);
        res.status(500).json({ error: 'Image upload failed' });
    }
});

router.delete('/:publicId', protectAdmin, async (req, res) => {
    try {
        // Cloudinary embeds the folder name in public_id, so you might receive something like luxcoin_listings/filename
        // The express route parameter `/:publicId` will only capture up to the slash.
        // Instead of using route param for a publicId with slashes, we will accept the publicId via query params or request body.
        return res.status(400).json({ error: 'Please use DELETE /api/upload endpoint with publicId in req.body' });
    } catch (error) {
        res.status(500).json({ error: 'Image deletion failed router issue' });
    }
});

router.delete('/', protectAdmin, async (req, res) => {
    try {
        const { publicId } = req.body;
        if (!publicId) {
            return res.status(400).json({ error: 'publicId is required in body' });
        }

        await cloudinary.uploader.destroy(publicId);
        res.json({ message: 'Image deleted from Cloudinary' });
    } catch (error) {
        console.error('Error deleting from Cloudinary:', error);
        res.status(500).json({ error: 'Image deletion failed' });
    }
});

export default router;
