import mongoose from 'mongoose';
const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },

    image: { type: String },
    images: { type: [String], default: [] }, // Lista e imazheve

    category: { type: String, required: true }, // sale ose rent
    type: { type: String }, // villa, apartment
    userEmail: { type: String, required: true },
    contact: { type: String, required: true },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    parking: { type: Number, required: true },
  },
  { timestamps: true }
);
const Listing = mongoose.model('Listing', listingSchema);
export default Listing;
