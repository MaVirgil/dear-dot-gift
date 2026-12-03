import { Router } from 'express';
import authService from '../services/auth.service.js';
const router = Router();

router.post('/api/auth/login', async (req, res) => {
  res.send({ data: 'login hit' });
});

router.post('/api/auth/logout', (req, res) => {
  res.send({ data: 'logout hit' });
});

router.post('/api/auth/register', async (req, res) => {
  res.send({ data: 'register hit' });
});

router.get('/api/auth/me', (req, res) => {
  res.send({ data: 'me hit' });
});

export default router;
