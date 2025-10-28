import mongoose from 'mongoose';
import dotenv from 'dotenv';
import listings from './data/listings.js';
import users from './data/users.js';
import User from './src/models/userModel.js';
import Listing from './src/models/listingModel.js';
import connectDB from './src/config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Listing.deleteMany();

    const formattedListings = listings.map((listing) => ({
      _id: listing._id,
      title: listing.title,
      description: listing.description,
      price: listing.price,
      city: listing.city,
      country: listing.country,
      image: listing.image,
      images: listing.images,
      category: listing.category,
      userEmail: listing.userEmail,
      contact: listing.contact,
      bedrooms: parseInt(listing.facilities.bedrooms),
      bathrooms: parseInt(listing.facilities.bathrooms),
      parking: parseInt(listing.facilities.parking),
    }));

    await Listing.insertMany(formattedListings);
    console.log('Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Listing.deleteMany();
    console.log('Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
