import { userData } from '../database/tempData.js';

async function get(userId) {
  const result = userData.get(userId);

  if (!result) {
    return { userData: null, error: 'not_found' };
  }

  const data = JSON.parse(result);

  return { userData: data, error: null };
}

async function save(userData, userId) {
  const inserted = userData.set(userId, JSON.stringify(userData));

  return null;
}

export default {
  get,
  save,
};
