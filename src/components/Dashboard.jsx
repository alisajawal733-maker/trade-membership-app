




import React from 'react';
import { Container, Row, Col, Card, Table, Button } from 'react-bootstrap';

const Dashboard = () => (
  <section id="dashboard" className="bg-dark text-light py-5">
    <Container>
      <h2 className="text-center text-danger fw-bold mb-4">Member Dashboard</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card className="bg-black text-light border-danger mb-4 shadow-sm">
            <Card.Body>
              <Card.Title className="text-danger">Bookings</Card.Title>
              <Table striped bordered hover variant="dark" size="sm">
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Electrician</td><td>2025-10-23</td></tr>
                  <tr><td>Plumber</td><td>2025-10-27</td></tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="bg-black text-light border-danger mb-4 shadow-sm">
            <Card.Body>
              <Card.Title className="text-danger">Invoices</Card.Title>
              <Table striped bordered hover variant="dark" size="sm">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>INV-001</td><td>Paid</td></tr>
                  <tr><td>INV-002</td><td>Unpaid</td></tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="bg-black text-light border-danger mb-4 shadow-sm">
            <Card.Body>
              <Card.Title className="text-danger">Support Tickets</Card.Title>
              <Table striped bordered hover variant="dark" size="sm">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>#1024</td><td>Open</td></tr>
                  <tr><td>#1025</td><td>Closed</td></tr>
                </tbody>
              </Table>
              <Button variant="danger" size="sm" className="mt-2">New Ticket</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Dashboard;