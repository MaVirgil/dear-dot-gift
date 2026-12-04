import { z } from 'zod';

const id = z.coerce.number('is required').int('must be an integer').positive('must be positive');

export const idParamSchema = z.object({
  id,
});
