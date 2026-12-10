import sessionsRepository from "../repository/sessions.repository.js";

async function getById(id) {
  const found = await sessionsRepository.getById(id);

  if (!found) {
    console.log('session not found');
    return { data: null, error: null };
  }
  const expired = found.expiresAt < Date.now();

  if (expired) {
    console.log('session expired, removing it from store...');
    await sessionsRepository.deleteById(id);
    return { data: null, error: null };
  }

  return { data: found, error: null };
}

async function save(id, sess) {
  const userId = sess.userId;
  const expiresAt = new Date(sess.cookie.expires).getTime();

  const inserted = await sessionsRepository.set({
    id,
    userId,
    data: sess,
    expiresAt,
  });

  if (!inserted) {
    throw new Error('something went wrong when upserting sessions');
  }

  return { data: inserted, error: null }
}

async function touch(id, sess) {
  const expiresAt = new Date(sess.cookie.expires).getTime();
  const didUpdate = await sessionsRepository.updateExpiry(id, sess, expiresAt);

  if (!didUpdate) {
    return { data: null, error: null };
  }

  return { data: null, error: null };
}

async function deleteById(id) {
  const didRemove = await sessionsRepository.deleteById(id);

  if (!didRemove) {
    return { data: null, error: null };
  }

  return { data: null, error: null };
}

async function clearExpired() {
  const now = Date.now();
  return await sessionsRepository.deleteExpired(now);
}

export default {
  getById,
  save,
  touch,
  deleteById,
  clearExpired,
}