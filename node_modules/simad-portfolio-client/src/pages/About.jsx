import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Badge, ProgressBar } from 'react-bootstrap';
import profileLight from '../assets/profile_light.jpg';
import profileDark from '../assets/profile_dark.jpg';

const skills = [
  { name: 'React', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'Bootstrap/CSS', level: 90 },
  { name: 'Python (Data)', level: 75 },
  { name: 'Git/GitHub', level: 85 },
];

export default function About() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');

  useEffect(() => {
    const handler = (e) => setTheme(e.detail?.theme || document.documentElement.getAttribute('data-theme'));
    window.addEventListener('themechange', handler);
    return () => window.removeEventListener('themechange', handler);
  }, []);

  const photo = theme === 'dark' ? (profileDark || profileLight) : (profileLight || profileDark);

  return (
    <Container className="py-5">
      <Row className="g-4 align-items-center">
        <Col md={5}>
          <Card className="border-0 shadow-sm overflow-hidden">
            <Card.Img src={photo} alt="Ahmed Omar" />
          </Card>
        </Col>
        <Col md={7}>
          <h2 className="fw-bold mb-3">About Me</h2>
          <p className="text-muted">
            I recently graduated in IT from SIMAD University. My interests include web development, data analysis,
            and building tools that solve real problems in Somalia. I enjoy React, Node.js, and Python.
          </p>
          <p className="text-muted">
            Outside of code, I document projects thoroughly and focus on clean UX. I'm open to internships and junior roles.
          </p>
        </Col>
      </Row>

      <Row className="g-4 mt-4">
        <Col md={12}><h3 className="fw-bold mb-3">Skills</h3></Col>
        {skills.map((s) => (
          <Col md={6} key={s.name}>
            <Card className="border-0 shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-semibold">{s.name}</span>
                <Badge bg="secondary">{s.level}%</Badge>
              </div>
              <ProgressBar now={s.level} />
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
