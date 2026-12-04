import recipientsRepository from '../repository/recipients.repository.js';

async function add(recipient) {
  const inserted = await recipientsRepository.add(recipient);

  return inserted;
}

async function getAllByUserId(id) {
  const found = await recipientsRepository.getAllByUserId(id);

  return found;
}

async function getById(id) {
  const found = await recipientsRepository.getById(id);

  return found;
}

export default {
  add,
  getAllByUserId,
  getById,
}