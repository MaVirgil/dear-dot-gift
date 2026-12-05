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
}