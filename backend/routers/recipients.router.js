import { Router } from 'express';
import validateBody from './middleware/validateBody.js';
import validateParams from './middleware/validateParams.js';
import requireAuth from './middleware/requireAuth.js';
import { recipientSubmitSchema, idParamSchema } from '../schemas/recipient.schema.js';
const router = Router();

router.post(
  '/api/recipients',
  requireAuth(),
  validateBody(recipientSubmitSchema),
  (req, res) => {
    res.send({ data: 'Create a recipient' });
  },
);

router.patch(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const recipientId = Number(req.params.id);
    res.send({ data: `Edit recipient by id: ${recipientId}` });
  },
);

router.delete(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const recipientId = Number(req.params.id);
    res.send({ data: `Delete recipient by id: ${recipientId}` });
  },
);

export default router;
