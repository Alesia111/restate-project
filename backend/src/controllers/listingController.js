import Listing from '../models/listingModel.js';
import multer from 'multer';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'backend/images/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

export const uploadImages = upload.array('images', 3);

export const createListing = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      city,
      country,
      category,
      type,
      contact,
      bedrooms,
      bathrooms,
      parking,
    } = req.body;

    if (
      !title ||
      !description ||
      !price ||
      !city ||
      !country ||
      !category ||
      !contact
    ) {
      return res
        .status(400)
        .json({ message: 'All required fields must be filled!' });
    }

    // ruan url e imazheve
    const images = req.files.map((file) => `/images/${file.filename}`);

    const newListing = new Listing({
      title,
      description,
      price,
      city,
      country,
      category,
      type,
      contact,
      bedrooms,
      bathrooms,
      parking,
      images,
    });

    await newListing.save();
    res.status(201).json(newListing);
  } catch (error) {
    res.status(500).json({ message: 'Error creating listing', error });
  }
};

export const getListings = async (req, res) => {
  try {
    let query = {};

    if (req.query.search) {
      query.$or = [
        { title: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { city: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    if (req.query.category && req.query.category !== 'all') {
      query.category = req.query.category;
    }
    if (req.query.type && req.query.type !== 'all') {
      query.type = req.query.type;
    }

    const limit = req.query.limit ? parseInt(req.query.limit) : 0;
    const listings = await Listing.find(query)
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching listing', error });
  }
};
