import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import nodemailer from 'nodemailer';

const router = Router();

const ensureDataFile = () => {
  const dataDir = path.join(process.cwd(), 'src', 'data');
  const filePath = path.join(dataDir, 'messages.json');
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, '[]', 'utf8');
  return filePath;
};

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: String(process.env.SMTP_SECURE) === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, and message are required' });
    }

    // Save to JSON
    const filePath = ensureDataFile();
    const list = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const entry = { id: Date.now(), name, email, message, date: new Date().toISOString() };
    list.push(entry);
    fs.writeFileSync(filePath, JSON.stringify(list, null, 2));

    // Send email if SMTP configured
    if (process.env.SMTP_HOST && process.env.EMAIL_TO) {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'no-reply@example.com',
        to: process.env.EMAIL_TO,
        subject: `New portfolio message from ${name}`,
        text: `From: ${name} <${email}>,\n\n${message}`,
      });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

export default router;
