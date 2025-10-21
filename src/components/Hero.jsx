import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => (
  <section id="home" className="bg-dark text-light py-5">
    <Container>
      <Row className="align-items-center">
        <Col md={6} className="mb-4 mb-md-0">
          <h1 className="display-4 fw-bold text-danger">Empowering Local Trades</h1>
          <p className="lead">Connecting skilled professionals & customers for fast, trusted service. Join Trade Care Partners for premium support, easy bookings, and secure payments.</p>
          <Button variant="danger" size="lg" className="me-3" href="#signup">Sign Up</Button>
          <Button variant="outline-light" size="lg" href="#services">Learn More</Button>
        </Col>
        <Col md={6} className="text-center">
          <img src="https://avatars.mds.yandex.net/i?id=43916289ee73516c88719439b4a738e592d6917d-6494634-images-thumbs&n=13" alt="Trade Hero" className="img-fluid rounded shadow" />
        </Col>
      </Row>
    </Container>
  </section>
);

export default Hero;