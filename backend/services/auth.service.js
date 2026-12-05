import { userToInsertSchema } from "../schemas/user.schema.js";
import crypto from "../lib/crypto.js";
import usersService from "./users.service.js";
import userDataRepository from '../repository/userData.repository.js';

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function register(user) {

  if (!(await emailIsAvailable(user.email))) {
    return { user: null, error: 'email_taken'}
  }

  try {
    const passwordHash = await crypto.hashPassword(user.password);

    const userVerified = userToInsertSchema.parse({
      passwordHash,
      ...user,
    });

    const inserted = await usersService.add(userVerified);

    await userDataRepository.save({ recipients: [] }, inserted.id);

    return { user: inserted, error: null };
  } catch (error) {
    return { user: null, error: error };
  }
}

async function login(email, password) {
  const targetUser = await usersService.getByEmail(email);

  const targetHash = targetUser?.passwordHash || "";

  const passwordMatches = await crypto.comparePassword(password, targetHash);

  if (!passwordMatches || !targetUser) {
    return { user: null, error: 'invalid_creds' };
  }

  return { user: targetUser, error: null };
}

/************************
 * VALIDATION FUNCTIONS *
 ************************/

async function emailIsAvailable(email) {
  const target = await usersService.getByEmail(email);

  return target === undefined;
}

export default {
  register,
  login,
};
