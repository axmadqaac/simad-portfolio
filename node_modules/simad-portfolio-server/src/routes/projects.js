import { Router } from 'express';

const router = Router();

const projects = [
  {
    id: 1,
    title: 'Somalia Mortality GLM',
    description: 'GLM-based mortality estimation using nutrition indicators (SAM).',
    tags: ['Python', 'GLM', 'Epi'],
    demoUrl: 'https://github.com/axmadqaac/somalia-mortality-glm',
    repoUrl: 'https://github.com/axmadqaac/somalia-mortality-glm',
  },
  {
    id: 2,
    title: 'IoT Smart Wheelchair',
    description: 'IoT-based assistive tech prototype for mobility support.',
    tags: ['IoT', 'ESP32', 'Cloud'],
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 3,
    title: 'Personal Portfolio (this site)',
    description: 'React + Bootstrap frontend with Node.js API backend.',
    tags: ['React', 'Bootstrap', 'Node'],
    demoUrl: '#',
    repoUrl: '#',
  }
];

router.get('/', (req, res) => {
  res.json({ projects });
});

export default router;
