



import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const TradeNavbar = () => (
  <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow">
    <Container>
      <Navbar.Brand href="/">Trade Care Partners</Navbar.Brand>
      <Navbar.Toggle aria-controls="main-navbar" />
      <Navbar.Collapse id="main-navbar">
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#services">Services</Nav.Link>
          <Nav.Link href="#signup">Signup</Nav.Link>
          <Nav.Link href="#login">Login</Nav.Link>
          <Nav.Link href="#dashboard">Dashboard</Nav.Link>
          <Nav.Link href="#support">Support</Nav.Link>
        </Nav>
        <div>
          <Button variant="danger" className="me-2" href="#signup">Sign Up</Button>
          <Button variant="outline-light" href="#login">Login</Button>
        </div>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default TradeNavbar;