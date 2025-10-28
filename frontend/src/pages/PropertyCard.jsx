import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaBed, FaBath } from 'react-icons/fa';

const PropertyCard = ({ property }) => {
  const API = process.env.REACT_APP_API_URL || '';
  const img = property.image
    ? property.image.startsWith('/images')
      ? API + property.image
      : property.image
    : '/images/placeholder.jpg';

  return (
    <Link to={`/listing/${property._id}`} className="text-decoration-none">
      <Card
        className="shadow-sm border-0 rounded overflow-hidden position-relative property-card-hover"
        style={{ height: '100%', minHeight: '450px' }}
      >
        <div className="position-absolute top-0 start-0 m-2">
          <Badge bg="dark" className="px-3 py-2">
            {property.category === 'rent'
              ? 'FOR RENT'
              : property.category?.toUpperCase() || 'LISTING'}
          </Badge>
        </div>

        <Card.Img
          variant="top"
          src={img}
          alt={property.title}
          className="property-image"
          style={{ height: '250px', objectFit: 'cover' }}
        />

        <Card.Body className="d-flex flex-column justify-content-between">
          <div>
            <Card.Title className="fw-bold text-dark">
              {property.title}
            </Card.Title>
            <Card.Text className="text-muted small d-flex align-items-center">
              <FaMapMarkerAlt className="me-1" /> {property.city},{' '}
              {property.country}
            </Card.Text>
            <div className="d-flex justify-content-between align-items-center mt-2 text-secondary">
              <span className="d-flex align-items-center">
                <FaBed className="me-1" /> {property.bedrooms}
              </span>
              <span className="d-flex align-items-center">
                <FaBath className="me-1" /> {property.bathrooms}
              </span>
            </div>
          </div>

          <h5 className="text-success fw-bold mt-3">
            {property.category === 'rent'
              ? `€${property.price} / month`
              : `€${property.price}`}
          </h5>
        </Card.Body>
      </Card>
    </Link>
  );
};

export default PropertyCard;
