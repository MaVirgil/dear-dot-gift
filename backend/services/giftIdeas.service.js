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
    const matches = giftIdea.occasionIds.filter(
      id => found.occasions.map(occasion => occasion.id).includes(id)
      ).length === giftIdea.occasionIds.length;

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

/********************
 * HELPER FUNCTIONS *
 ********************/

function prepareSubmittedGiftIdea(giftIdea) {
  return {
    ...giftIdea,
    id: idGenerator.generate(),
    given: false,
  }
}

export default {
  add,
}