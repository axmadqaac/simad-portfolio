import { Router } from 'express';
import path from 'path';
import fs from 'fs';

const router = Router();

router.get('/resume', (req, res) => {
  const resumePath = path.join(process.cwd(), 'public', 'resume.pdf');
  if (!fs.existsSync(resumePath)) {
    return res.status(404).send('Resume not found. Place resume.pdf in server/public');
  }
  res.sendFile(resumePath);
});

export default router;
