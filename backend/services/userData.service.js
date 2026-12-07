import userDataRepository from "../repository/userData.repository.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function get(id) {
  const userData = await userDataRepository.get(id);
  return { userData, error: null };
}

export default {
  get,
}