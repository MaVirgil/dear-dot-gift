import { z } from 'zod';

const id = z.uuid('must be a valid uuid');
const name = z.string('is required').trim().min(1, 'is required');
const date = z.iso.date('must be a valid ISO date (YYYY-MM-DD)');
const recurring = z.boolean('must be true or false');
const note = z.string('must be text').trim().exactOptional();
const given = z.boolean('must be true or false');
const link = z.httpUrl().exactOptional();
const occasionIds = z
  .array(id, 'must be a list')
  .refine(
    (arr) => new Set(arr).size === arr.length,
    'must not contain duplicates',
  );

export const giftIdeaSubmitSchema = z.strictObject({
  name,
  note,
  link,
  occasionIds,
  given: given.default(false),
});

export const giftIdeaDbSchema = z.strictObject({
  id,
  occasionIds,
  name,
  note,
  link,
  given,
});

export const occasionSubmitSchema = z.object({
  name,
  date,
  recurring,
});

export const occasionDbSchema = z.strictObject({
  id,
  name,
  date,
  recurring,
});

export const recipientSubmitSchema = z.object({
  name,
});

export const recipientDbSchema = z.strictObject({
  id,
  name,
  occasions: z.array(occasionDbSchema, 'must be a list'),
  giftIdeas: z.array(giftIdeaDbSchema, 'must be a list'),
});

export const userDataDbSchema = z.strictObject({
  recipients: z.array(recipientDbSchema, 'must be a list'),
});
