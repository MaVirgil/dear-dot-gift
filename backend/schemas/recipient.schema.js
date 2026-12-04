import { z } from 'zod';

const name = z.string('is required').trim();

export const recipientSubmitSchema = z.object({
  name,
});