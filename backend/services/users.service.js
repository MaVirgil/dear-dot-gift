import usersRepository from '../repository/users.repository.js';

async function add(user) {
  const inserted = await usersRepository.add(user);

  return inserted;
}

export default {
  add,
}