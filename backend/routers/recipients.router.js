import { Router } from 'express';
import { validateBody, validateParams } from './middleware/requestValidation.js';
import { recipientSubmitSchema, recipientPatchSchema } from '../schemas/userData.schema.js';
import { idParamSchema } from '../schemas/requestParams.schema.js';
import errors from '../lib/errors.js';
import requireAuth from './middleware/requireAuth.js';
import recipientsService from '../services/recipients.service.js';

const router = Router();

/*
  Fetches a list of full recipient objects with nested occasions and gift-ideas.
  since each user is expected to have a very limited amount of data
  associated with them, it is all fetched on the client at app mount,
  as such there really is no need for GET routes for each individual model in the system
*/
router.get('/api/recipients', requireAuth(), async (req, res) => {

  const { recipients, error } = await recipientsService.getCompleteByUserId(req.userId);

  if (error) {
    console.log('GET /api/recipients: an error occured:', error);
    const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
    return res.status(httpCode).send(body);
  }

  res.send({ data: recipients });
});

router.post(
  '/api/recipients',
  requireAuth(),
  validateBody(recipientSubmitSchema),
  async (req, res) => {
    const { created, error} = await recipientsService.add(req.body, req.userId);

    if (error) {
      console.log('POST /api/recipients: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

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

    const { edited, error } = await recipientsService.edit(req.body, recipientId, req.userId);
    
    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    if (error) {
      console.log('PATCH /api/recipients/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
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

    const { deleted, error } = await recipientsService.remove(recipientId, req.userId);

    if (error === 'not_found') {
      const { httpCode, body } = errors.NOT_FOUND('recipient');
      return res.status(httpCode).send(body);
    }

    if (error) {
      console.log('DELETE /api/recipients/{id}: an error occured:', error);
      const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
      return res.status(httpCode).send(body);
    }

    res.status(204).send();
  },
);

export default router;
