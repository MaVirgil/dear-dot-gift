import userDataRepository from "../repository/userData.repository.js"
import { userDataDbSchema } from "../schemas/userData.schema.js";
import idGenerator from "../lib/idGenerator.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function add(occasion, recipientId, userId) {
  try {
    const occasionFull = prepareSubmittedOccasion(occasion);

    const userData = await userDataRepository.get(userId);

    const found = userData.recipients.find(
      (recipient) => recipient.id === recipientId
    );

    if (!found) {
      return { created: null, error: 'not_found' };
    }

    found.occasions.push(occasionFull)

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { created: occasionFull, error: null };
  } catch (error) {
    return { created: null, error };
  }
}

async function edit(updatedFields, id, userId) {
  try {
    const userData = await userDataRepository.get(userId);

    const targetRecipient = userData.recipients.find((recipient) =>
      recipient.occasions.some((occasion) => occasion.id === id),
    );

    if (!targetRecipient) {
      return { edited: null, error: 'not_found' };
    }

    const target = targetRecipient.occasions.find(
      (occasion) => occasion.id === id
    );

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
      (recipient) => recipient.occasions.some(
        (occasion) => occasion.id === id
      ),
    );

    if (!targetRecipient) {
      return { deleted: null, error: 'not_found'};
    }

    const occasionIndex = targetRecipient?.occasions?.findIndex(
      (occasion) => occasion.id === id
    );

    const deleted = targetRecipient.occasions.splice(occasionIndex, 1);

    // cleanup reference to id in giftIdeas
    targetRecipient.giftIdeas.forEach((giftIdea) => {
      giftIdea.occasionIds = giftIdea.occasionIds.filter(occasionId => occasionId !== id);
    });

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

function prepareSubmittedOccasion(occasion) {
  return {
    ...occasion,
    id: idGenerator.generate(),
  }
}

export default {
  add,
  edit,
  remove,
}