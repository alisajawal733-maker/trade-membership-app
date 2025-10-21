



import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Support = () => (
  <section id="support" className="bg-dark text-light py-5">
    <Container>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="bg-black text-light border-danger shadow">
            <Card.Body>
              <h3 className="text-center text-danger mb-4">24/7 Support</h3>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Issue / Query</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Describe your issue..." />
                </Form.Group>
                <Button variant="danger" type="submit" className="w-100">Submit Ticket</Button>
                <div className="text-center mt-3">
                  <small>Our team will respond ASAP!</small>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Support;