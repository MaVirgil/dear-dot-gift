// TODO: replace with database connection

const userList = [
  {
    id: 1,
    email: 'admin@example.org',
    firstName: 'John',
    lastName: 'Doe',
    passwordHash: '$2b$14$shkhZxcvMEH6PaXbnkz.l.NSMly1xE3g71ze9dO6GVqNv/GHE63OW',
  }
]

async function add(user) {
  // TODO: remove manual id assignment once database connection is in place
  const nextId = userList.length + 1;

  user.id = nextId;

  userList.push(user);

  return user;
}

async function getByEmail(email) {
  const found = userList.find((user) => user.email === email);

  return found;
}

async function getById(id) {
  const found = userList.find((user) => user.id === id);

  return found;
}

export default {
  add,
  getByEmail,
  getById,
}