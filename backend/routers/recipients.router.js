import { Router } from 'express';
import { validateBody, validateParams } from './middleware/requestValidation.js';
import { recipientSubmitSchema, recipientPatchSchema } from '../schemas/userData.schema.js';
import { idParamSchema } from '../schemas/requestParams.schema.js';
import errors from '../lib/errors.js';
import requireAuth from './middleware/requireAuth.js';
import recipientsService from '../services/recipients.service.js';

const router = Router();

router.post(
  '/api/recipients',
  requireAuth(),
  validateBody(recipientSubmitSchema),
  async (req, res) => {
    const { created, error: _e} = await recipientsService.add(
      req.body,
      req.userId
    );

    res.status(201).send({ data: created });
  },
);

router.patch(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(recipientPatchSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { edited, error } = await recipientsService.edit(
      req.body, recipientId,
      req.userId
    );
    
    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    res.send({ data: edited });
  },
);

router.delete(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { deleted: _d, error } = await recipientsService.remove(
      recipientId,
      req.userId,
    );

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    res.status(204).send();
  },
);

export default router;
