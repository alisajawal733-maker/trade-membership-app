



import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

const Booking = () => (
  <section id="booking" className="bg-black text-light py-5">
    <Container>
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="bg-dark text-light border-danger shadow">
            <Card.Body>
              <h3 className="text-center text-danger mb-4">Book a Service</h3>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Service</Form.Label>
                  <Form.Select>
                    <option>Electrician</option>
                    <option>Plumber</option>
                    <option>Gas Technician</option>
                    <option>Solar Expert</option>
                    <option>Data Technician</option>
                    <option>AC Technician</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Time</Form.Label>
                  <Form.Control type="time" />
                </Form.Group>
                <Button variant="danger" type="submit" className="w-100">Confirm Booking</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Booking;