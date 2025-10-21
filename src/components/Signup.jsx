


import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Signup = () => (
  <section id="signup" className="bg-dark text-light py-5">
    <Container>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="bg-black text-light border-danger shadow">
            <Card.Body>
              <h3 className="text-center text-danger mb-4">Sign Up</h3>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Subscription Plan</Form.Label>
                  <Form.Select>
                    <option>Basic</option>
                    <option>Premium</option>
                  </Form.Select>
                </Form.Group>
                <Button variant="danger" type="submit" className="w-100">Sign Up</Button>
                <div className="text-center mt-3">
                  <small>Stripe payment integration coming soon</small>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Signup;
