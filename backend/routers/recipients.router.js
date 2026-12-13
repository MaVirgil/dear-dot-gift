import { Router } from 'express';
import { validateBody, validateParams } from './middleware/requestValidation.js';
import { recipientSubmitSchema, recipientPatchSchema } from '../schemas/userData.schema.js';
import { idParamSchema } from '../schemas/requestParams.schema.js';
import sockets from '../lib/sockets.js';
import errors from '../lib/errors.js';
import requireAuth from './middleware/requireAuth.js';
import recipientsService from '../services/recipients.service.js';

const router = Router();

router.post(
  '/api/recipients',
  requireAuth(),
  validateBody(recipientSubmitSchema),
  async (req, res) => {
    const { data } = await recipientsService.add(
      req.body,
      req.userId
    );

    sockets.notifyUser(req.userId);
    res.status(201).send({ data });
  },
);

router.patch(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(recipientPatchSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { data, error } = await recipientsService.edit(
      req.body, recipientId,
      req.userId
    );
    
    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    sockets.notifyUser(req.userId);
    res.send({ data });
  },
);

router.delete(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { error } = await recipientsService.remove(
      recipientId,
      req.userId,
    );

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }
    
    sockets.notifyUser(req.userId);
    res.status(204).send();
  },
);

export default router;
