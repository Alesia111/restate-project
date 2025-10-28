import React, { useState, useEffect } from 'react';
import http from '../api/http';
import PropertyCard from './PropertyCard';
import { Container, Row, Col, Button } from 'react-bootstrap';
import '../styles/Properties.css';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: 'all', type: 'all' });

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await http.get('/api/listings', { params: filters });
      setProperties(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to load properties. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []); // initial load

  const setCategory = (val) => setFilters((f) => ({ ...f, category: val }));
  const setType = (val) => setFilters((f) => ({ ...f, type: val }));

  return (
    <Container className="properties-page">
      <div className="filter-container shadow-sm">
        <h3 className="filter-title">Filter Properties</h3>
        <Row className="g-2 justify-content-center">
          <Col md={6} className="d-flex gap-2 justify-content-center">
            {['all', 'sale', 'rent', 'luxury'].map((c) => (
              <Button
                key={c}
                className={`filter-btn ${
                  filters.category === c ? 'active' : ''
                }`}
                onClick={() => setCategory(c)}
              >
                {c === 'all' ? 'All' : c.toUpperCase()}
              </Button>
            ))}
          </Col>
          <Col md={6} className="d-flex gap-2 justify-content-center">
            {['all', 'apartment', 'villa', 'house'].map((t) => (
              <Button
                key={t}
                className={`filter-btn ${filters.type === t ? 'active' : ''}`}
                onClick={() => setType(t)}
              >
                {t === 'all'
                  ? 'All Types'
                  : t.charAt(0).toUpperCase() + t.slice(1)}
              </Button>
            ))}
          </Col>
        </Row>
        <div className="text-center mt-3">
          <Button onClick={fetchData} className="filter-btn active">
            Apply
          </Button>
        </div>
      </div>

      <h2 className="text-center fw-bold mb-4 page-title">All Properties</h2>

      {loading ? (
        <p className="text-center">Loading properties...</p>
      ) : error ? (
        <p className="text-center text-danger">{error}</p>
      ) : properties.length === 0 ? (
        <p className="text-center text-muted">No properties found.</p>
      ) : (
        <Row className="g-4">
          {properties.map((property) => (
            <Col key={property._id} lg={4} md={6} sm={12} className="d-flex">
              <PropertyCard property={property} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Properties;
