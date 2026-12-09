import userDataService from './userData.service.js';
import idGenerator from '../lib/idGenerator.js';

/*********************
 * EXPOSED FUNCTIONS *
 *********************/


async function add(recipient, userId) {
  const recipientFull = prepareSubmittedRecipient(recipient);
  
  const { data: userData } = await userDataService.get(userId);
  userData.recipients.push(recipientFull);

  await userDataService.save(userData, userId);

  return { data: recipientFull, error: null };
}

async function edit(updatedFields, id, userId) {
  const { data: userData } = await userDataService.get(userId);
  const target = userData.recipients.find((recipient) => recipient.id === id);

  if (!target) {
    return { data: null, error: 'not_found' };
  }

  Object.entries(updatedFields).forEach(([key, value]) => {
    target[key] = value;
  });

  await userDataService.save(userData, userId);

  return { data: target, error: null };
}

async function remove(id, userId) {
  const { data: userData } = await userDataService.get(userId);

  const recipientIndex = userData.recipients.findIndex(
    (recipient) => recipient.id === id,
  );

  if (recipientIndex === -1) {
    return { data: null, error: 'not_found' };
  }

  const deleted = userData.recipients.splice(recipientIndex, 1);
  await userDataService.save(userData, userId);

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