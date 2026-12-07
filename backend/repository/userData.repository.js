import { userMap } from '../database/tempData.js';
import { userDataDbSchema } from '../schemas/userData.schema.js';

async function createRow(userId) {
  const emptyUserData = userDataDbSchema.parse({ recipients: [] });

  userMap.set(userId, JSON.stringify(emptyUserData));
}

async function get(userId) {
  const result = userMap.get(userId);

  if (!result) {
    throw new Error('Something went wrong when fetching from the database');
  }

  const data = JSON.parse(result);

  return data;
}

async function save(userData, userId) {
  userMap.set(userId, JSON.stringify(userData));
}

export default {
  get,
  save,
  createRow,
};
