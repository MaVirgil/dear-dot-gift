import bcrypt from 'bcryptjs';

const SALT_ROUNDS = 14

async function hashPassword(password) {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

async function comparePassword(password, hash) {
  return await bcrypt.compare(password, hash);
}

export default {
  hashPassword,
  comparePassword,
};
