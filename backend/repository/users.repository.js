import { db } from "../database/sqliteConnection.js";
import { userDbSchema } from '../schemas/user.schema.js';

const USER_FIELD_ALIASES = `
  id,
  email,
  first_name AS firstName,
  last_name AS lastName,
  password_hash AS passwordHash
`

async function add(user) {
  const parsed = userDbSchema.parse(user);

  const result = db.prepare(`
    INSERT INTO users (
      email,
      first_name,
      last_name,
      password_hash
    )
    VALUES (?, ?, ?, ?)
    RETURNING ${USER_FIELD_ALIASES}
    `).get(parsed.email, parsed.firstName, parsed.lastName, parsed.passwordHash);

  return result;
}

async function getByEmail(email) {
  const result = db.prepare(`
      SELECT ${USER_FIELD_ALIASES}
      FROM users
      WHERE email = ?  
    `).get(email);

  return result;
}

async function getById(id) {
  const result = db.prepare(`
      SELECT ${USER_FIELD_ALIASES}
      FROM users
      WHERE id = ?  
    `).get(id);

  return result;
}

export default {
  add,
  getByEmail,
  getById,
}