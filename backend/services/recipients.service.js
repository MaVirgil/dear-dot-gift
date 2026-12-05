import userDataRepository from "../repository/userData.repository.js";

async function add(recipient) {
  const inserted = await recipientsRepository.add(recipient);

  return inserted;
}

async function getCompleteByUserId(id) {
  const { userData, error } = await userDataRepository.get(id);

  if (error) {
    return { recipients: null, error };
  }

  return { recipients: userData, error: null };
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