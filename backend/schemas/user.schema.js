import { z } from 'zod';

const email = z
  .string('is required')
  .trim()
  .toLowerCase()
  .min(1, 'is required')
  .pipe(z.email('must be a valid email'));

const firstName = z
  .string('is required')
  .trim()
  .min(1, 'is required')
  .max(50, 'must be at most 50 characters');

const lastName = firstName;

const password = z
  .string('is required')
  .min(12, 'must be at least 12 characters')
  .max(64, 'must be at most 64 characters');

export const userRegisterSchema = z.object({
  email,
  firstName,
  lastName,
  password,
});

export const userToInsertSchema = z.object({
  email,
  firstName,
  lastName,
  passwordHash: z.string(),
});

export const publicUserSchema = z.object({
  id: z.number(),
  email,
  firstName,
  lastName,
});

export const loginUserSchema = z.object({
  email: z.string('is required').trim().toLowerCase(),
  password: z.string('is required'),
});
