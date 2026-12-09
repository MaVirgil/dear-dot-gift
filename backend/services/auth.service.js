import crypto from "../lib/crypto.js";
import { transaction } from "../database/sqliteConnection.js";
import usersService from "./users.service.js";
import userDataService from './userData.service.js';

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function register(user) {

  if (!(await emailIsAvailable(user.email))) {
    return { data: null, error: 'email_taken'}
  }

  const passwordHash = await crypto.hashPassword(user.password);

  const toInsert = {
    passwordHash,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };

  const data = await transaction(async () => {
    const { data: serviceResult } = await usersService.add(toInsert);
    await userDataService.initForUser(serviceResult.id);

    return serviceResult;
  });

  return { data, error: null };
}

async function login(email, password) {
  const { data: targetUser } = await usersService.getByEmail(email);

  const targetHash = targetUser?.passwordHash || "";

  const passwordMatches = await crypto.comparePassword(password, targetHash);

  if (!passwordMatches || !targetUser) {
    return { data: null, error: 'invalid_creds' };
  }

  return { data: targetUser, error: null };
}

/************************
 * VALIDATION FUNCTIONS *
 ************************/

async function emailIsAvailable(email) {
  const { data: target } = await usersService.getByEmail(email);

  return target === undefined;
}

export default {
  register,
  login,
};
