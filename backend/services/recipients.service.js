import userDataRepository from "../repository/userData.repository.js";
import idGenerator from '../lib/idGenerator.js';
import { userDataDbSchema } from "../schemas/userData.schema.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function add(recipient, userId) {

  try {
    const recipientFull = prepareSubmittedRecipient(recipient)

    const userData = await userDataRepository.get(userId);

    userData.recipients.push(recipientFull);

    const userDataValidated = userDataDbSchema.parse(userData);

    await userDataRepository.save(userDataValidated, userId);

    return { created: recipientFull, error: null };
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

/********************
 * HELPER FUNCTIONS *
 ********************/

function prepareSubmittedRecipient(recipient) {
  return {
    ...recipient,
    id: idGenerator.generate(),
    occasions: [],
    giftIdeas: [],
  }
}

export default {
  add,
  getCompleteByUserId,
}