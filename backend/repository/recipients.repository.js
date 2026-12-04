import { recipients } from "../database/tempData.js";

async function add(recipient) {
  // TODO: remove manual id assignment once database connection is in place
  const nextId = recipients.length + 1;

  recipient.id = nextId;

  recipients.push(recipient);

  return recipient;
}

async function getCompleteByUserId(userId) {
  const found = recipients.filter((recipient) => recipient.userId === userId);

  return found;
}

async function getById(id) {
  // TODO: implement RLS so a user can only access their own recipients
  const found = recipients.find((recipient) => recipient.id === id);

  return found;
}

export default {
  add,
  getCompleteByUserId,
  getById,
}
