import { db } from '../database/sqliteConnection.js';
import { userDataDbSchema } from '../schemas/userData.schema.js';


async function get(userId) {
  const result = db.prepare(`
    SELECT *
    FROM user_data
    WHERE user_id = ?
    `).get(userId);
  
  if (!result) {
    throw new Error('Something went wrong when fetching from the database');
  }
  
  const data = JSON.parse(result.value);
  return data;
}

async function save(userData, userId) {
  const parsed = userDataDbSchema.parse(userData);

  const result = db.prepare(`
    UPDATE user_data
    SET value = ?
    WHERE user_id = ?
    RETURNING *
    `).get(JSON.stringify(parsed), userId);

  if (!result) {
    throw new Error('Something went wrong when writing to the database');
  }

  const saved = JSON.parse(result.value);
  return saved;
}

async function createRow(userId) {
  const emptyUserData = JSON.stringify(
    userDataDbSchema.parse({ recipients: [] }),
  );

  const result = db.prepare(`
    INSERT into user_data (user_id, value)
    VALUES (?, ?)
    `).run(userId, emptyUserData);

  if (result.changes !== 1) {
    throw new Error('something went wrong when creating new row in database');
  }
}

export default {
  get,
  save,
  createRow,
};
