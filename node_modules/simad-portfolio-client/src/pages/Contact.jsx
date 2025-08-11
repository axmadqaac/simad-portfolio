import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { sendMessage } from '../api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendMessage(form);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (e) {
      setStatus('error');
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 720 }}>
      <h2 className="fw-bold mb-3">Contact</h2>
      <p className="text-muted">Send me a message—I'll reply by email.</p>
      {status === 'success' && <Alert variant="success">Thanks! Your message was sent.</Alert>}
      {status === 'error' && <Alert variant="danger">Sorry, something went wrong.</Alert>}

      <Form onSubmit={onSubmit} className="surface p-4 mt-2">
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={5} name="message" value={form.message} onChange={onChange} placeholder="How can I help?" required />
        </Form.Group>
        <div className="d-flex justify-content-end gap-2">
          <Button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </Button>
        </div>
      </Form>
    </Container>
  );
}
