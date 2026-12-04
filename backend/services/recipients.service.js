import recipientsRepository from '../repository/recipients.repository.js';

async function add(recipient) {
  const inserted = await recipientsRepository.add(recipient);

  return inserted;
}

async function getCompleteByUserId(id) {
  const found = await recipientsRepository.getCompleteByUserId(id);

  return { recipients: found, error: null };
}

async function getByIdForUser(id, userId) {
  const found = await recipientsRepository.getById(id);

  return found;
}

export default {
  add,
  getCompleteByUserId,
  getByIdForUser,
}