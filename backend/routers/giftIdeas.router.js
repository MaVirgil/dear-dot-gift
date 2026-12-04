import { Router } from 'express';
import requireAuth from './middleware/requireAuth.js';
import validateBody from './middleware/validateBody.js';
import validateParams from './middleware/validateParams.js';
import { idParamSchema } from '../schemas/recipient.schema.js';

const router = Router();

router.post(
  '/api/recipients/:id/gift-ideas',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const recipientId = req.params.id;
    res.send({
      data: `POST a gift-idea for recipient with id: ${recipientId}`,
    });
});

router.patch(
  '/api/gift-ideas/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const ideaId = request.params.id;
    res.send({ data: `Edit gift-idea with id: ${ideaId}` });
  },
);

router.delete(
  '/api/gift-idea/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const ideaId = req.params.id;
    res.send({ data: `Delete occasion with id: ${ideaId}` });
  },
);

export default router;
