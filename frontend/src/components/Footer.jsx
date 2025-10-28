import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer
      style={{ backgroundColor: '#111' }}
      className="text-white py-5 mt-5"
    >
      <Container>
        <Row className="align-items-center">
          {/* Logo and Description */}
          <Col md={4} className="mb-4 mb-md-0 text-center text-md-start">
            <Link
              to="/"
              className="d-flex align-items-center gap-2 text-decoration-none justify-content-center justify-content-md-start"
            >
              <img
                src="/images/logo3.png"
                alt="InvestaReal Logo"
                className="footer-logo"
                height="40"
              />
              <span className="fs-4 fw-bold text-light">InvestaReal</span>
            </Link>
            <p className="text-secondary mt-2 small">
              Your trusted partner in real estate. Find your dream home today!
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-4 mb-md-0 text-center">
            <h5 className="fw-semibold text-light">Quick Links</h5>
            <ul className="list-unstyled text-secondary small d-flex flex-column gap-2">
              <li>
                <Link
                  to="/properties"
                  className="footer-link text-white text-decoration-none"
                >
                  Find Properties
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="footer-link text-white text-decoration-none"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="footer-link text-white text-decoration-none"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="footer-link text-white text-decoration-none"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </Col>

          {/* Contact Info & Social Media */}
          <Col md={4} className="text-center text-md-end">
            <h5 className="fw-semibold text-light">Contact Us</h5>
            <p className="text-secondary small mb-1">📍 Tirana, Albania</p>
            <p className="text-secondary small mb-1">📧 info@investareal.com</p>
            <p className="text-secondary small mb-3">📞 +355 67 123 4567</p>
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a href="#" className="footer-social text-secondary">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="footer-social text-secondary">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="footer-social text-secondary">
                <FaLinkedin size={20} />
              </a>
            </div>
          </Col>
        </Row>
        <hr className="border-secondary mt-4" />
        <p className="text-center text-secondary small mb-0">
          © {new Date().getFullYear()} InvestaReal. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
