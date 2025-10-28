import React from 'react';
import '../styles/About.css'; // Importimi i stilizimeve të jashtme
import { FaHandshake, FaBuilding, FaUsers, FaStar } from 'react-icons/fa';

const About = () => {
  return (
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header">
        <div className="about-image">
          <img src="/images/logo2.png" alt="InvestaReal Logo" />
        </div>
        <div className="about-text">
          <h1>Your Trusted Partner in Real Estate</h1>
          <p>
            At <span className="highlight">InvestaReal</span>, we connect you
            with the best real estate opportunities. Whether you're searching
            for your dream home, an investment, or commercial spaces, we make it
            effortless.
          </p>
          <p>
            Transparency, innovation, and premium service define our approach.
            Our team ensures seamless transactions and top-tier market insights.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="about-features">
        <div className="feature-card">
          <FaHandshake className="feature-icon" />
          <h3>Trusted Network</h3>
          <p>Partnered with top agents & developers for exclusive listings.</p>
        </div>

        <div className="feature-card">
          <FaBuilding className="feature-icon" />
          <h3>Diverse Portfolio</h3>
          <p>
            From luxury villas to commercial spaces, find the perfect match.
          </p>
        </div>

        <div className="feature-card">
          <FaUsers className="feature-icon" />
          <h3>Expert Guidance</h3>
          <p>Our professionals ensure smooth transactions and legal clarity.</p>
        </div>

        <div className="feature-card">
          <FaStar className="feature-icon" />
          <h3>Customer Satisfaction</h3>
          <p>Personalized service tailored to your real estate needs.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
