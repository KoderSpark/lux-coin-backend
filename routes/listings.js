import express from 'express';
import {
    getListings,
    getListingById,
    getAdminListings,
    createListing,
    updateListing,
    deleteListing,
    updateListingStatus
} from '../controllers/listingController.js';
import protectAdmin from '../middleware/authMiddleware.js';

const router = express.Router();

// Public / User routes
router.get('/', getListings);
router.get('/:id', getListingById);

// Admin routes
router.get('/admin/all', protectAdmin, getAdminListings);
router.post('/admin', protectAdmin, createListing);
router.put('/admin/:id', protectAdmin, updateListing);
router.delete('/admin/:id', protectAdmin, deleteListing);
router.patch('/admin/:id/status', protectAdmin, updateListingStatus);

export default router;
