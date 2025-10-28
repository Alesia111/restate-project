import React, { useState } from 'react';
import http from '../api/http';

const AddListing = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    country: '',
    category: 'sale', // sale | rent | luxury
    type: 'apartment', // apartment | villa | house
    contact: '',
    bedrooms: '',
    bathrooms: '',
    parking: '',
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleImageChange = (e) => setImages(e.target.files);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    const payload = {
      ...formData,
      price: Number(formData.price || 0),
      bedrooms: Number(formData.bedrooms || 0),
      bathrooms: Number(formData.bathrooms || 0),
      parking: Number(formData.parking || 0),
    };
    Object.entries(payload).forEach(([k, v]) => data.append(k, v));
    for (let i = 0; i < images.length; i++) data.append('images', images[i]);

    try {
      setLoading(true);
      await http.post('/api/listings', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Listing added successfully!');
    } catch (error) {
      console.error('Error adding listing:', error?.response?.data || error);
      alert('Failed to add listing. Check required fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="container py-5">
      <div className="row g-3">
        <div className="col-md-6">
          <input
            name="title"
            className="form-control"
            placeholder="Title"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="price"
            type="number"
            className="form-control"
            placeholder="Price"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="city"
            className="form-control"
            placeholder="City"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="country"
            className="form-control"
            placeholder="Country"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <select
            name="category"
            className="form-select"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="sale">Sale</option>
            <option value="rent">Rent</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        <div className="col-md-6">
          <select
            name="type"
            className="form-select"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="house">House</option>
          </select>
        </div>
        <div className="col-12">
          <textarea
            name="description"
            className="form-control"
            placeholder="Description"
            rows={4}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <input
            name="bedrooms"
            type="number"
            className="form-control"
            placeholder="Bedrooms"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <input
            name="bathrooms"
            type="number"
            className="form-control"
            placeholder="Bathrooms"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-4">
          <input
            name="parking"
            type="number"
            className="form-control"
            placeholder="Parking"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="contact"
            className="form-control"
            placeholder="Contact phone"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="file"
            multiple
            className="form-control"
            onChange={handleImageChange}
            required
          />
        </div>
        <div className="col-12">
          <button disabled={loading} type="submit" className="btn btn-dark">
            {loading ? 'Saving…' : 'Add Listing'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddListing;
