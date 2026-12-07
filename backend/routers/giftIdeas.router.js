import { Router } from 'express';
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

    const { created, error } = await giftIdeasService.add(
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
  
    if (error) {
      console.log('POST /api/recipients/:id/gift-ideas: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.status(201).send({ data: created });
});

router.patch(
  '/api/gift-ideas/:id',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(giftIdeaPatchSchema),
  async (req, res) => {
    const giftIdeaId = req.params.id;
    
    const { edited, error } = await giftIdeasService.edit(req.body, giftIdeaId, req.userId);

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

    if (error) {
      console.log('PATCH /api/gift-ideas/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.send({ data: edited });
  },
);

router.delete(
  '/api/gift-ideas/:id',
  requireAuth(),
  validateParams(idParamSchema),
  async (req, res) => {
    const giftIdeaId = req.params.id;

    const { deleted, error } = await giftIdeasService.remove(
      giftIdeaId,
      req.userId
    );

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('gift-idea');
      return res.status(httpCode).send(body);
    }

    if (error) {
      console.log('DELETE /api/gift-ideas/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.status(204).send();
  },
);

export default router;
