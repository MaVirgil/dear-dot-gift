import { Router } from 'express';
import requireAuth from './middleware/requireAuth.js';

const router = Router();

/*
  because each user has a very small amount of data,
  all of it is fetched on the client on app mount, so a single route
  for all the user-specific data eliminates the use for multiple
  requests during normal user flow, and is a defensible solution here
*/
router.get('/api/data', requireAuth(), (req, res) => {
  res.send({ data: 'OK' });
});

export default router;