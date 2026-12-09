import userDataRepository from "../repository/userData.repository.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function get(id) {
  const userData = await userDataRepository.get(id);

  return { data: userData, error: null };
}

async function save(userData, userId) {
  const inserted = await userDataRepository.save(userData, userId);
  return { data: inserted, error: null };
}

async function initForUser(userId) {
  await userDataRepository.createRow(userId);
}

export default {
  get,
  save,
  initForUser,
}