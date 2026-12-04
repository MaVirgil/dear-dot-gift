import usersRepository from '../repository/users.repository.js';

async function add(user) {
  const inserted = await usersRepository.add(user);

  return inserted;
}

async function getByEmail(email) {
  const found = await usersRepository.getByEmail(email);

  return found;
}

async function getById(id) {
  const found = await usersRepository.getById(id);

  return found;
}

export default {
  add,
  getByEmail,
  getById,
}
