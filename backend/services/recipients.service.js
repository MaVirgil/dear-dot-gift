import userDataRepository from "../repository/userData.repository.js";
import idGenerator from '../lib/idGenerator.js';
import { recipientDbSchema, userDataDbSchema } from "../schemas/userData.schema.js";
import { ca } from "zod/v4/locales";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function add(recipient, userId) {

  try {
    const recipientValidated = recipientDbSchema.parse(
      prepareSubmittedRecipient(recipient)
    );

    const userData = await userDataRepository.get(userId);

    userData.recipients.push(recipientValidated);

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { created: userDataValidated, error: null };
  } catch (error) {
    return { created: null, error };
  }
}

async function getCompleteByUserId(id) {
  try {
    const userData = await userDataRepository.get(id);    
    return { recipients: userData, error: null };
  } catch (error) {
    return { recipients: null, error };
  }
}

async function getByIdForUser(id, userId) {
  const found = await recipientsRepository.getById(id);

  return found;
}

/********************
 * HELPER FUNCTIONS *
 ********************/

function prepareSubmittedRecipient(recipient) {
  return {
    id: idGenerator.generate(),
    occasions: [],
    giftIdeas: [],
    ...recipient,
  }
}

export default {
  add,
  getCompleteByUserId,
  getByIdForUser,
}