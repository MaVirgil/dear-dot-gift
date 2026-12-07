import { Router } from 'express';
import requireAuth from './middleware/requireAuth.js';
import errors from '../lib/errors.js';
import { validateBody, validateParams } from './middleware/requestValidation.js';
import { occasionSubmitSchema, occasionPatchSchema } from '../schemas/userData.schema.js';
import { idParamSchema } from '../schemas/requestParams.schema.js';
import occasionsService from '../services/occasions.service.js';

const router = Router();

router.post(
  '/api/recipients/:id/occasions',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(occasionSubmitSchema),
  async (req, res) => {
    const recipientId = req.params.id;

    const { created, error } = await occasionsService.add(req.body, recipientId, req.userId);

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }
  
    if (error) {
      console.log('POST /api/recipients: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.status(201).send({ data: created });
});

router.patch(
  '/api/occasions/:id',
  requireAuth(),
  validateParams(idParamSchema),
  validateBody(occasionPatchSchema),
  async (req, res) => {
    const occasionId = req.params.id;

    const { edited, error } = await occasionsService.edit(req.body, occasionId, req.userId);
    
    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('occasion');
      return res.status(httpCode).send(body);
    }

    if (error) {
      console.log('PATCH /api/occasions/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.send({ data: edited });
});

router.delete(
  '/api/occasions/:id',
  requireAuth(),
  validateParams(idParamSchema),
  async (req, res) => {
    const occasionId = req.params.id;

    const { deleted, error } = await occasionsService.remove(occasionId, req.userId);

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('occasion');
      return res.status(httpCode).send(body);
    }

    if (error) {
      console.log('DELETE /api/occasions/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.status(204).send();
});

export default router;