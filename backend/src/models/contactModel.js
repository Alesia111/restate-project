import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true } // Adds createdAt & updatedAt timestamps
);

const ContactMessage = mongoose.model('ContactMessage', contactSchema);

export default ContactMessage;
