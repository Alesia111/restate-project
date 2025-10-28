import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import http from '../api/http';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import HeroSection from '../components/HeroSection';
import PropertyCard from './PropertyCard';
import '../styles/Home.css';

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get('search') || '';
  const category = params.get('category') || 'all';
  const type = params.get('type') || 'all';

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { data } = await http.get('/api/listings', {
          params: { search: searchQuery, category, type, limit: 6 },
        });
        setProperties(Array.isArray(data) ? data : []);
      } catch (err) {
        setError('Failed to load properties. Please try again later.');
      } finally {
        setLoading(false);
      }
    })();
  }, [searchQuery, category, type]);

  return (
    <div className="bg-light">
      <HeroSection />

      <Container className="py-5">
        <h2 className="text-center mb-5 fw-bold text-dark">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : 'Latest Properties'}
        </h2>

        {loading ? (
          <div className="text-center my-4">
            <Spinner animation="border" />
          </div>
        ) : error ? (
          <Alert variant="danger" className="text-center">
            {error}
          </Alert>
        ) : properties.length === 0 ? (
          <Alert variant="info" className="text-center">
            No properties found.
          </Alert>
        ) : (
          <Row className="g-4 justify-content-center">
            {properties.map((property) => (
              <Col key={property._id} lg={4} md={6} sm={12} className="d-flex">
                <PropertyCard property={property} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default HomePage;
