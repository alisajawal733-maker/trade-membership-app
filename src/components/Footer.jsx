


import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => (
  <footer className="bg-dark text-light pt-4 pb-2 mt-5">
    <Container>
      <Row>
        <Col md={6}>
          <h5 className="text-danger fw-bold">Trade Care Partners</h5>
          <p>Lahore, Pakistan</p>
          <p>Email: alisajawal733@gmail.com</p>
          <p>Phone: +92 3086865940</p>
        </Col>
        <Col md={6} className="text-md-end">
          <h6>Follow us:</h6>
          <a href="#" className="text-danger me-2">Facebook</a>
          <a href="#" className="text-danger me-2">Twitter</a>
          <a href="#" className="text-danger">LinkedIn</a>
          <div className="mt-3">
            <a href="#home" className="text-light me-3">Home</a>
            <a href="#services" className="text-light me-3">Services</a>
            <a href="#signup" className="text-light me-3">Signup</a>
            <a href="#login" className="text-light me-3">Login</a>
            <a href="#dashboard" className="text-light me-3">Dashboard</a>
            <a href="#support" className="text-light">Support</a>
          </div>
        </Col>
      </Row>
      <hr className="bg-danger mt-4" />
      <p className="text-center text-secondary mb-0">© 2025 Trade Care Partners. All Rights Reserved.</p>
    </Container>
  </footer>
);

export default Footer;