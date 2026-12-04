const recipientsList = [
  {
    id: 1,
    userId: 1, // emulates a foreign key relationship
    name: "Laura",
  },
  {
    id: 2,
    userId: 1,
    name: "Signe",
  }
]

async function add(recipient) {
  // TODO: remove manual id assignment once database connection is in place
  const nextId = recipientsList.length + 1;

  recipient.id = nextId;

  recipientsList.push(recipient);

  return recipient;
}

async function getAllByUserId(userId) {
  const found = recipientsList.filter((recipient) => recipient.userId === userId);

  return found;
}

async function getById(id) {
  // TODO: implement RLS so a user can only access their own recipients
  const found = recipientsList.find((recipient) => recipient.id === id);

  return found;
}

export default {
  add,
  getAllByUserId,
  getById,
}
