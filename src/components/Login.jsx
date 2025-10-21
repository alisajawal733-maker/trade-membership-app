





import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Login = () => (
  <section id="login" className="bg-black text-light py-5">
    <Container>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="bg-dark text-light border-danger shadow">
            <Card.Body>
              <h3 className="text-center text-danger mb-4">Login</h3>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>
                <Button variant="danger" type="submit" className="w-100">Login</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Login;