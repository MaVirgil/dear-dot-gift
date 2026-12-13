import { Router } from 'express';
import sockets from '../lib/sockets.js';
import requireAuth from './middleware/requireAuth.js';
import { validateBody, validateParams } from './middleware/requestValidation.js';
import { idParamSchema } from '../schemas/requestParams.schema.js';
import { giftIdeaSubmitSchema, giftIdeaPatchSchema } from '../schemas/userData.schema.js';
import giftIdeasService from '../services/giftIdeas.service.js';
import errors from '../lib/errors.js';

const router = Router();

router.post(
  '/api/recipients/:id/gift-ideas',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(giftIdeaSubmitSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { data, error } = await giftIdeasService.add(
      req.body, recipientId,
      req.userId
    );
    
    if (error === 'invalid_reference') {
      const { httpCode, body } = errors.INVALID_REFERENCE({
        occasionIds: [
          'contains unknown occasion ids',
        ],
      });
      return res.status(httpCode).send(body);
    }

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    sockets.notifyUser(req.userId);
    res.status(201).send({ data });
  }
);

router.patch(
  '/api/gift-ideas/:id',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(giftIdeaPatchSchema),
  async (req, res) => {
    const giftIdeaId = req.params.id;

    const { data, error } = await giftIdeasService.edit(
      req.body,
      giftIdeaId,
      req.userId,
    );

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('gift-idea');
      return res.status(httpCode).send(body);
    }

    if (error === 'invalid_reference') {
      const { httpCode, body } = errors.INVALID_REFERENCE({
        occasionIds: ['contains unknown occasion ids'],
      });
      return res.status(httpCode).send(body);
    }

    sockets.notifyUser(req.userId);
    res.send({ data });
  },
);

router.delete(
  '/api/gift-ideas/:id',
  requireAuth(),
  validateParams(idParamSchema),
  async (req, res) => {
    const giftIdeaId = req.params.id;

    const { error } = await giftIdeasService.remove(
      giftIdeaId,
      req.userId
    );

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('gift-idea');
      return res.status(httpCode).send(body);
    }

    sockets.notifyUser(req.userId);
    res.status(204).send();
  },
);

export default router;
