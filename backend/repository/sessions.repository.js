import { db } from '../database/sqliteConnection.js';
import { sessionDbSchema } from '../schemas/sessions.schema.js';

const SESSION_FIELD_ALIASES = `
  id,
  user_id AS userId,
  data,
  expires_at AS expiresAt
`;

async function getById(sessionId) {
  const result = db.prepare(`
    SELECT ${SESSION_FIELD_ALIASES}
    FROM sessions
    WHERE id = ?
  `).get(sessionId);

  // TODO: remove debug print statement
  console.log(result);

  if (!result) {
    return result;
  }

  result.data = JSON.parse(result.data);
  return result;
}

async function set(session) {
  const parsed = sessionDbSchema.parse(session);

  const result = db.prepare(`
    INSERT INTO sessions (
      id,
      user_id,
      data,
      expires_at
    )
    VALUES (?, ?, ?, ?)
    ON CONFLICT(id)
    DO UPDATE SET
      user_id = excluded.user_id,
      data = excluded.data,
      expires_at = excluded.expires_at
    RETURNING ${SESSION_FIELD_ALIASES}
  `).get(parsed.id, parsed.userId, JSON.stringify(parsed.data), parsed.expiresAt);

  result.data = JSON.parse(result.data);
  return result;
}

async function updateExpiry(id, sessionData, expiresAt) {

  const result = db.prepare(`
    UPDATE sessions
    SET
      data = ?,
      expires_at = ?
    WHERE id = ?
  `).run(JSON.stringify(sessionData), expiresAt, id);

  return result.changes > 0;
}

async function deleteById(id) {
  const result = db.prepare(`
    DELETE FROM sessions
    WHERE id = ?
  `).run(id);

  return result.changes > 0;
}

async function deleteExpired(now) {
  const result = db.prepare(`
    DELETE FROM sessions
    WHERE expires_at < ?
  `).run(now);

  return result.changes > 0;
}

export default {
  getById,
  set,
  updateExpiry,
  deleteById,
  deleteExpired
}