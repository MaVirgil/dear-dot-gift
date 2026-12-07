import { Router } from 'express';
import requireAuth from './middleware/requireAuth.js';
import userDataService from '../services/userData.service.js';

const router = Router();

/*
  Fetches an array of full recipient objects with nested occasions and gift-ideas.
  since each user is expected to have a very limited amount of data
  associated with them, it is all fetched on the client at app mount,
  as such there is no need for GET routes for each individual model in the system
*/
router.get('/api/user-data', requireAuth(), async (req, res) => {

  const { userData, error } = await userDataService.get(
    req.userId,
  );

  res.send({ data: userData });
});

export default router;
