import { z } from 'zod';

const name = z.string('is required').trim();
const id = z.coerce.number('is required').int('must be an integer').positive('must be positive');

export const idParamSchema = z.object({
  id,
});

export const recipientSubmitSchema = z.object({
  name,
});