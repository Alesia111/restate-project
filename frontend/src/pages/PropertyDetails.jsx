import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import http from '../api/http';
import { Container, Row, Col, Carousel } from 'react-bootstrap';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt } from 'react-icons/fa';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const API = process.env.REACT_APP_API_URL || '';

  useEffect(() => {
    (async () => {
      try {
        const { data } = await http.get(`/api/listings/${id}`);
        setProperty(data);
      } catch (err) {
        setError('Failed to fetch property details.');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <p className="text-center text-secondary mt-5">
        Loading property details...
      </p>
    );
  if (error || !property)
    return <p className="text-center text-danger mt-5">Property not found!</p>;

  const imgs = (property.images || []).map((u) =>
    u?.startsWith('/images') ? API + u : u
  );

  return (
    <Container className="mt-5 py-5">
      <Row>
        <Col md={10} className="mx-auto">
          {imgs.length > 0 ? (
            <Carousel interval={3000} fade>
              {imgs.map((img, index) => (
                <Carousel.Item key={index}>
                  <img
                    src={img}
                    alt={`Property ${index}`}
                    className="d-block w-100 rounded"
                    style={{ maxHeight: '500px', objectFit: 'cover' }}
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <p className="text-center text-danger">No images available</p>
          )}

          <h1 className="mt-4 fw-bold text-dark">{property.title}</h1>
          <p className="text-muted">
            <FaMapMarkerAlt className="me-2" /> {property.city},{' '}
            {property.country}
          </p>

          <Row className="mt-3 text-secondary">
            <Col>
              <FaBed className="me-1" /> {property.bedrooms} Bedrooms
            </Col>
            <Col>
              <FaBath className="me-1" /> {property.bathrooms} Bathrooms
            </Col>
            <Col>
              <FaRulerCombined className="me-1" /> {property.size || '—'} m²
            </Col>
          </Row>

          <h3 className="text-success fw-bold mt-4">
            {property.category === 'rent'
              ? `€${property.price} / month`
              : `€${property.price}`}
          </h3>

          <p className="mt-3 text-muted">{property.description}</p>
        </Col>
      </Row>
    </Container>
  );
};

export default PropertyDetails;
