import { Router } from 'express';
import { validateBody } from './middleware/requestValidation.js';
import { userRegisterSchema, userPublicSchema, userLoginSchema } from '../schemas/user.schema.js';
import errors from '../lib/errors.js';
import authService from '../services/auth.service.js';
const router = Router();

router.post(
  '/api/auth/login',
  validateBody(userLoginSchema),
  async (req, res) => {
    const creds = req.body;

    const { user, error } = await authService.login(creds.email, creds.password);

    if (error) {
      const { httpCode, body } = errors.INVALID_CREDENTIALS();
      return res.status(httpCode).send(body);
    }

    const result = userPublicSchema.parse(user);
    res.send({ data: { user: result.data }});
  }
);


router.post(
  '/api/auth/register',
  validateBody(userRegisterSchema),
  async (req, res) => {
    const userToInsert = req.body;
    const { user, error } = await authService.register(userToInsert);

    if (error === 'email_taken') {
      const { httpCode, body } = errors.EMAIL_TAKEN();
      return res.status(httpCode).send(body);
    }

    const result = userPublicSchema.parse(user);
    const publicUser = result.data;
    res.send({ data: { created: publicUser } });
  },
);

router.post('/api/auth/logout', (req, res) => {
  res.send({ data: 'logout hit' });
});

router.get('/api/auth/me', (req, res) => {
  // TODO: read session once implemented
  res.send({ data: 'me hit' });
});

export default router;
