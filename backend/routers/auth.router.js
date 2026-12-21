import { Router } from 'express';
import { validateBody } from './middleware/requestValidation.js';
import { userRegisterSchema, userPublicSchema, userLoginSchema } from '../schemas/user.schema.js';
import errors from '../lib/errors.js';
import sockets from '../lib/sockets.js';
import authService from '../services/auth.service.js';
import requireAuth from './middleware/requireAuth.js';
import usersService from '../services/users.service.js';
import { rateLimiter } from './middleware/rateLimiter.js';
const router = Router();

const authLimiter = rateLimiter(10, (req) => req.body.email);

router.post(
  '/api/auth/login',
  validateBody(userLoginSchema),
  authLimiter,
  async (req, res, next) => {
    const creds = req.body;

    const { data, error } = await authService.login(creds.email, creds.password);

    if (error) {
      const { httpCode, body } = errors.INVALID_CREDENTIALS();
      return res.status(httpCode).send(body);
    }
    const publicUser = userPublicSchema.parse(data);

    req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      req.session.userId = data.id;
      res.send({ data: { user: publicUser }});
    });
  }
);


router.post(
  '/api/auth/register',
  validateBody(userRegisterSchema),
  authLimiter,
  async (req, res) => {
    const { data, error } = await authService.register(req.body);

    if (error === 'email_taken') {
      const { httpCode, body } = errors.EMAIL_TAKEN();
      return res.status(httpCode).send(body);
    }

    const publicUser = userPublicSchema.parse(data);
    res.status(201).send({ data: { created: publicUser } });
  },
);

router.post(
  '/api/auth/logout',
  (req, res, next) => {
    const sessionId = req.session.id;
    req.session.destroy((error) => {
      if (error) {
        return next(error);
      }
      
      sockets.disconnectSession(sessionId);
      res.clearCookie('connect.sid');
      res.status(204).send();
    });
  }
);

router.get(
  '/api/auth/me',
  requireAuth(),
  async (req, res) => {
    const { data, error } = await usersService.getById(req.userId);

    if (error) {
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    const publicUser = userPublicSchema.parse(data);

    res.send({ data: { user: publicUser } });
  }
);

export default router;
