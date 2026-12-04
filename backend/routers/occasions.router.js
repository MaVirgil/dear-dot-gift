import { Router } from 'express';
import requireAuth from './middleware/requireAuth.js';
import validateBody from './middleware/validateBody.js';
import validateParams from './middleware/validateParams.js';
import { idParamSchema } from '../schemas/recipient.schema.js';

const router = Router();

router.post(
  '/api/recipients/:id/occasions',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const recipientId = req.params.id;
    res.send({
      data: `POST ocassion for recipient with id: ${recipientId}`,
    });
});

router.patch(
  '/api/occasions/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const occasionId = req.params.id;
    res.send({ data: `Edit occasion with id: ${occasionId}` });
});

router.delete(
  '/api/occasions/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const occasionId = req.params.id;
    res.send({ data: `Delete occasion with id: ${occasionId}` });
});

export default router;