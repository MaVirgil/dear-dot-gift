// TODO: replace with database connection

const userList = [
  {
    email: 'admin@example.org',
    firstName: 'John',
    lastName: 'Doe',
    passwordHash: 'abc',
  }
]

async function add(user) {
  // TODO: remove manual id assignment once database connection is in place
  const nextId = userList.length + 1;

  user.id = nextId;

  return user;
}

export default {
  add,
}