import express from 'express';
import {
  createListing,
  getListings,
  getListingById,
  uploadImages,
} from '../controllers/listingController.js';

const router = express.Router();

router.post('/', uploadImages, createListing);

router.get('/', getListings);

router.get('/:id', getListingById);

export default router;
