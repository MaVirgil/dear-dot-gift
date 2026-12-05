import { z } from 'zod';

const id = z.uuid('must be a valid uuid');

export const idParamSchema = z.object({
  id,
});
