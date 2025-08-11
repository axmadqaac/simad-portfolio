import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { resumeUrl } from '../api';

export default function Home() {
  return (
    <div className="hero d-flex align-items-center">
      <Container className="py-5 text-center text-md-start">
        <h1 className="display-5 fw-bold">Hello, I'm Ahmed 👋</h1>
        <p className="lead text-muted mb-4">
          IT graduate from SIMAD University (Mogadishu). I build clean, reliable systems and data-driven apps.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Button as={Link} to="/projects" size="lg">View Projects</Button>
          <Button as={Link} to="/contact" variant="outline-primary" size="lg">Contact Me</Button>
          <Button as="a" href={resumeUrl()} variant="secondary" size="lg">Download Resume</Button>
        </div>
      </Container>
    </div>
  );
}
