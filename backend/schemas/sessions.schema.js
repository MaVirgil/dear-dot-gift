import { z } from 'zod';

const id = z.string();
const userId = z.number().int();
const data = z.looseObject();
const expiresAt = z.number().int();

export const sessionDbSchema = z.strictObject({
  id,
  userId,
  data,
  expiresAt,
});