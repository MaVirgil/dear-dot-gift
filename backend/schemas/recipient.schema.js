import { z } from 'zod';

const name = z.string('is required').trim().min(1, 'is required');

export const recipientSubmitSchema = z.object({
  name,
});