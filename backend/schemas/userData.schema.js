import { z } from 'zod';

const id = z.uuid('must be a valid uuid');
const name = z.string('is required').trim().min(1, 'is required');
const date = z.iso.date('must be a valid ISO date (YYYY-MM-DD)');

/************
 * OCCASION *
************/

export const occasionDbSchema = z.strictObject({
  id,
  name,
  date,
  recurring: z.boolean('must be true or false'),
});

export const occasionSubmitSchema = occasionDbSchema.pick({
  name: true,
  date: true,
  recurring: true
});

export const occasionPatchSchema = occasionSubmitSchema
  .partial()
  .refine((body) => Object.keys(body).length !== 0, {
    error: 'must contain at least one field',
  });

/*************
 * GIFT-IDEA *
*************/

const given = z.boolean('must be true or false');

export const giftIdeaDbSchema = z.strictObject({
  id,
  occasionIds: z
  .array(id, 'must be a list')
  .refine(
    (arr) => new Set(arr).size === arr.length,
    'must not contain duplicates',
  ),
  name,
  note: z.string('must be text').trim().exactOptional(),
  link: z.httpUrl().exactOptional(),
  given,
});

export const giftIdeaSubmitSchema = giftIdeaDbSchema.pick({
  name: true,
  note: true,
  link: true,
  occasionIds: true,
}).extend({
  given: given.default(false),
});

export const giftIdeaPatchSchema = giftIdeaDbSchema
  .pick({
    name: true,
    note: true,
    link: true,
    occasionIds: true,
    given: true,
  })
  .partial()
  .refine((body) => Object.keys(body).length !== 0, {
    error: 'must contain at least one field',
  });


/*************
 * RECIPIENT *
*************/

export const recipientDbSchema = z.strictObject({
  id,
  name,
  occasions: z.array(occasionDbSchema, 'must be a list'),
  giftIdeas: z.array(giftIdeaDbSchema, 'must be a list'),
});

export const recipientSubmitSchema = recipientDbSchema.pick({
  name: true,
});

export const recipientPatchSchema = recipientSubmitSchema
  .partial()
  .refine((body) => Object.keys(body).length !== 0, {
    error: 'must contain at least one field',
  });

/************
 * USERDATA *
************/

export const userDataDbSchema = z.strictObject({
  recipients: z.array(recipientDbSchema, 'must be a list'),
});
