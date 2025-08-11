import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import { fetchProjects } from '../api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects()
      .then(({ projects }) => setProjects(projects))
      .catch(() => setError('Failed to load projects.'));
  }, []);

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-4">Projects</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Row className="g-4">
        {projects.map(p => (
          <Col key={p.id} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text className="text-muted">{p.description}</Card.Text>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {p.tags?.map((t, i) => (
                    <Badge bg="secondary" key={i}>{t}</Badge>
                  ))}
                </div>
                <div className="d-flex gap-2">
                  <Button as="a" href={p.demoUrl} target="_blank" rel="noreferrer">Demo</Button>
                  <Button as="a" href={p.repoUrl} target="_blank" rel="noreferrer" variant="outline-primary">Code</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
