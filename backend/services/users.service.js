import usersRepository from '../repository/users.repository.js';

async function add(user) {
  const inserted = await usersRepository.add(user);

  return { data: inserted, error: null };
}

async function getByEmail(email) {
  const found = await usersRepository.getByEmail(email);
  return { data: found, error: null };
}

async function getById(id) {
  const found = await usersRepository.getById(id);
  return { data: found, error: null };
}

export default {
  add,
  getByEmail,
  getById,
}
