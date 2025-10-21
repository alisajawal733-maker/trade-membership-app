


import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const services = [
  { title: 'Electricians', desc: 'Certified experts for all electrical needs.', img: 'https://avatars.mds.yandex.net/i?id=5cd9d607a2c30832c0b726853aaf433d17fc8483-16442799-images-thumbs&n=13' },
  { title: 'Plumbers', desc: 'Professional plumbing and repairs.', img: 'https://avatars.mds.yandex.net/i?id=eef88c5bdee01f591bcab2a83e51cece90d6108a-5435838-images-thumbs&n=13' },
  { title: 'Gas Technicians', desc: 'Safe, reliable gas services.', img: 'https://avatars.mds.yandex.net/i?id=dc8ed62846d4569b4d1b7d4e7653bd923c7e9be0-12399165-images-thumbs&n=13' },
  { title: 'Solar Experts', desc: 'Clean energy solar solutions.', img: 'https://avatars.mds.yandex.net/i?id=ccdbad40921a6becdd4511e9a77eb8c4c1697845-7012837-images-thumbs&n=13' },
  { title: 'Data Technicians', desc: 'Networking & data cabling.', img: 'https://avatars.mds.yandex.net/i?id=9633503eca57d95267274f618fc0c2930ee9193b-8219873-images-thumbs&n=13' },
  { title: 'AC Technicians', desc: 'Air conditioning install & service.', img: 'https://avatars.mds.yandex.net/i?id=ff96fad257c8899af9961c169472b602ebe5ceae-5339868-images-thumbs&n=13' }
];

const Services = () => (
  <section id="services" className="bg-black text-light py-5">
    <Container>
      <h2 className="text-center text-danger fw-bold mb-4">Our Services</h2>
      <Row xs={1} sm={2} md={3} className="g-4">
        {services.map((svc, idx) => (
          <Col key={idx}>
            <Card className="h-100 bg-dark text-light border-danger shadow-sm">
              <Card.Img variant="top" src={svc.img} alt={svc.title} />
              <Card.Body>
                <Card.Title className="text-danger">{svc.title}</Card.Title>
                <Card.Text>{svc.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default Services;
