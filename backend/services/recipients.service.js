import userDataRepository from "../repository/userData.repository.js";
import idGenerator from '../lib/idGenerator.js';
import { userDataDbSchema } from "../schemas/userData.schema.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/


async function add(recipient, userId) {
  const recipientFull = prepareSubmittedRecipient(recipient);

  const userData = await userDataRepository.get(userId);
  userData.recipients.push(recipientFull);

  const userDataValidated = userDataDbSchema.parse(userData);
  await userDataRepository.save(userDataValidated, userId);

  return { data: recipientFull, error: null };
}

async function edit(updatedFields, id, userId) {
  const userData = await userDataRepository.get(userId);
  const target = userData.recipients.find((recipient) => recipient.id === id);

  if (!target) {
    return { data: null, error: 'not_found' };
  }

  Object.entries(updatedFields).forEach(([key, value]) => {
    target[key] = value;
  });

  const userDataValidated = userDataDbSchema.parse(userData);
  await userDataRepository.save(userDataValidated, userId);

  return { data: target, error: null };
}

async function remove(id, userId) {
  const userData = await userDataRepository.get(userId);

  const recipientIndex = userData.recipients.findIndex(
    (recipient) => recipient.id === id,
  );

  if (recipientIndex === -1) {
    return { data: null, error: 'not_found' };
  }

  const deleted = userData.recipients.splice(recipientIndex, 1);
  const userDataValidated = userDataDbSchema.parse(userData);
  await userDataRepository.save(userDataValidated, userId);

  return { data: deleted, error: null };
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
  edit,
  remove,
}