import React, { useState } from 'react';
import axios from 'axios';
import '../styles/Contact.css'; // Importimi i CSS së jashtme
import {
  FaUser,
  FaEnvelope,
  FaPaperPlane,
  FaPhone,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/api/contact/send',
        formData
      );
      setStatus(response.data.message);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Failed to send message. Please try again.');
    }
  };

  return (
    <div className="contact-container">
      <h2 className="contact-title">Get in Touch</h2>

      {/* Contact Details */}
      <div className="contact-details">
        <div className="contact-info">
          <FaMapMarkerAlt className="contact-icon" />
          <p>Tirana, Albania</p>
        </div>
        <div className="contact-info">
          <FaPhone className="contact-icon" />
          <p>+355 67 123 4567</p>
        </div>
        <div className="contact-info">
          <FaEnvelope className="contact-icon" />
          <p>info@investareal.com</p>
        </div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="input-group">
          <FaUser className="input-icon" />
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="submit-button">
          <FaPaperPlane /> Send Message
        </button>
      </form>

      {status && <p className="status-message">{status}</p>}
    </div>
  );
};

export default Contact;
