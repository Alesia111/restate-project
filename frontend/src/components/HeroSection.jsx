import React from 'react';
import { Container } from 'react-bootstrap';
import '../styles/HeroSection.css';

const HeroSection = () => {
  return (
    <div
      className="hero-section"
      style={{
        backgroundImage: `url('/images/hero-image4.jpg')`,
      }}
    >
      <Container>
        <h1 className="display-4 fw-bold text-white">Find Your Dream Home</h1>
        <p className="lead text-white">Discover the best property listings</p>

        <div className="hero-search-container"></div>
      </Container>
    </div>
  );
};

export default HeroSection;
