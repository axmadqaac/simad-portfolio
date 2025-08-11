import React from 'react';
import { Container } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="py-4 bg-light mt-auto border-top">
      <Container className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        <div className="text-muted">© {new Date().getFullYear()} Ahmed Omar</div>
        <div className="d-flex gap-3">
          <a href="https://github.com/axmadqaac" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={20} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
          <a href="mailto:you@example.com" aria-label="Email"><FaEnvelope size={20} /></a>
        </div>
      </Container>
    </footer>
  );
}
