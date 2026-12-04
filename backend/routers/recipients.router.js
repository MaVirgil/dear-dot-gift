import { Router } from 'express';
import validateBody from './middleware/validateBody.js';
import validateParams from './middleware/validateParams.js';
import requireAuth from './middleware/requireAuth.js';
import { recipientSubmitSchema, idParamSchema } from '../schemas/recipient.schema.js';
const router = Router();

router.get('/api/recipients', (req, res) => {
  res.send({ data: 'GET recipients' });
});

router.get(
  '/api/recipients/:id',
  requireAuth(),
  validateParams(idParamSchema),
  (req, res) => {
    const recipientId = Number(req.params.id);
    res.send({ data: `GET recipient by id: ${recipientId}` });
  },
);

router.post(
  '/api/recipients',
  validateBody(recipientSubmitSchema),
  (req, res) => {
    res.send({ data: 'Create a recipient' });
  },
);

router.patch('/api/recipients/:id', (req, res) => {
  const recipientId = Number(req.params.id);
  res.send({ data: `Edit recipient by id: ${recipientId}` });
});

router.delete('/api/recipients/:id', (req, res) => {
  const recipientId = Number(req.params.id);
  res.send({ data: `Delete recipient by id: ${recipientId}` });
});

router.get('/api/recipients/:id/occasions', (req, res) => {
  const recipientId = Number(req.params.id);
  res.send({
    data: `GET all gift-ocassions for recipient with id: ${recipientId}`,
  });
});

router.post('/api/recipients/:id/occasions', (req, res) => {
  const recipientId = Number(req.params.id);
  res.send({
    data: `POST all gift-ocassions for recipient with id: ${recipientId}`,
  });
});

/*
TODO: consider moving occasions to own router.
Since occasions are so strictly tied to recipients, it might make more sense
 to keep the routes together?
*/

router.get('/api/occasions/:id', (req, res) => {
  const occasionId = Number(req.params.id);
  res.send({ data: `Get occasion with id: ${occasionId}` });
});

router.patch('/api/occasions/:id', (req, res) => {
  const occasionId = Number(req.params.id);
  res.send({ data: `Edit occasion with id: ${occasionId}` });
});

router.delete('/api/occasions/:id', (req, res) => {
  const occasionId = Number(req.params.id);
  res.send({ data: `Delete occasion with id: ${occasionId}`} );
});

export default router;
