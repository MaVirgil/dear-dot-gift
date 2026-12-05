import { userMap } from '../database/tempData.js';

async function createRow(userId) {
  userMap.set(userId, JSON.stringify({ recipients: [] }));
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
