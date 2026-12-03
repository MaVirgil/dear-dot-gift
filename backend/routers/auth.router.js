import { Router } from 'express';
import { validateBody } from './middleware/validateBody.js';
import { userRegisterSchema, publicUserSchema } from '../schemas/user.schema.js';
import errors from '../lib/errors.js';
import authService from '../services/auth.service.js';
const router = Router();

router.post('/api/auth/login', async (req, res) => {
  res.send({ data: 'login hit' });
});

router.post('/api/auth/logout', (req, res) => {
  res.send({ data: 'logout hit' });
});

router.post('/api/auth/register', validateBody(userRegisterSchema), async (req, res) => {
  const userToInsert = req.body;
  const { user, error } = await authService.register(userToInsert);

  if (error) {
    console.log('an error occured when creating public user:', error);
    const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
    return res.status(httpCode).send(body);
  }

  const result = publicUserSchema.safeParse(user);

  if (result.error) {
    console.log("an error occured when creating public user:", result.error);
    const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
    return res.status(httpCode).send(body);
  }

  const publicUser = result.data;

  res.send({ data: { created: publicUser } });
});

router.get('/api/auth/me', (req, res) => {
  res.send({ data: 'me hit' });
});

export default router;
