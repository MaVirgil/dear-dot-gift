import userDataRepository from "../repository/userData.repository.js"
import { userDataDbSchema } from "../schemas/userData.schema.js";
import idGenerator from "../lib/idGenerator.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function add(giftIdea, recipientId, userId) {
  try {
    const giftIdeaFull = prepareSubmittedGiftIdea(giftIdea);

    const userData = await userDataRepository.get(userId);

    const found = userData.recipients.find(
      (recipient) => recipient.id === recipientId
    );

    if (!found) {
      return { created: null, error: 'not_found' };
    }

    // verify that all occasionIds match occasions
    const matches = verifyOccasionIds(
      giftIdea.occasionIds,
      found.occasions,
    );

    if (!matches) {
      return { created: null, error: 'invalid_reference' };
    }

    found.giftIdeas.push(giftIdeaFull);

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { created: giftIdeaFull, error: null };
  } catch (error) {
    return { created: null, error };
  }
}

async function edit(updatedFields, id, userId) {
  try {
    const userData = await userDataRepository.get(userId);

    const targetRecipient = userData.recipients.find((recipient) =>
      recipient.giftIdeas.some((giftIdea) => giftIdea.id === id),
    );

    if (!targetRecipient) {
      return { edited: null, error: 'not_found' };
    }

    const target = targetRecipient.giftIdeas.find(
      (giftIdea) => giftIdea.id === id
    );

    // verify that any new occasionIds match existing occasions
    if (updatedFields.occasionIds) {
      const matches = verifyOccasionIds(updatedFields.occasionIds, targetRecipient.occasions);

      if (!matches) {
        return { edited: null, error: 'invalid_reference' };
      }
    }

    Object.entries(updatedFields).forEach(([key, value]) => {
      target[key] = value;
    });

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { edited: target, error: null };
  } catch (error) {
    return { edited: null, error };
  }
}

async function remove(id, userId) {
 try {
    const userData = await userDataRepository.get(userId);
    
    const targetRecipient = userData.recipients.find(
      (recipient) => recipient.giftIdeas.some(
        (giftIdea) => giftIdea.id === id
      ),
    );

    const giftIdeaIndex = targetRecipient?.giftIdeas?.findIndex(
      (giftIdea) => giftIdea.id === id
    );

    if (giftIdeaIndex === undefined || giftIdeaIndex === -1) {
      return { deleted: null, error: 'not_found'};
    }
    
    const deleted = targetRecipient.giftIdeas.splice(giftIdeaIndex, 1);

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { deleted, error: null };
  } catch (error) {
    return { deleted: null, error }
  }
}

/********************
 * HELPER FUNCTIONS *
 ********************/

function prepareSubmittedGiftIdea(giftIdea) {
  return {
    ...giftIdea,
    id: idGenerator.generate(),
  }
}

function verifyOccasionIds(occasionIds, targetOccasions) {
  return occasionIds.filter(
    (id) => targetOccasions.map(
      (occasion) => occasion.id
    ).includes(id),
  ).length === occasionIds.length;
}

export default {
  add,
  edit,
  remove,
}