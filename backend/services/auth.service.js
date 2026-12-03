import { toInsertSchema } from "../schemas/user.schema.js";
import crypto from "../lib/crypto.js";
import usersService from "./users.service.js";

/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function register(user) {
  const validationErrors = await validateRegister(user);

  if (validationErrors.length > 0) {
    return { user: null, error: validationErrors };
  }

  const passwordHash = await crypto.hashPassword(user.password);

  const result = toInsertSchema.safeParse({
    passwordHash,
    ...user,
  });

  if (result.error) {
    return { user: null, error: result.error };
  }

  const inserted = await usersService.add(result.data);

  return { user: inserted, error: null };
}

async function login(email, password) {
  // TODO: fetch user from repository matching on email

  // TODO: extract passwordHash from target user
  const targetHash = '';

  const validationErrors = validateLogin(email, password, targetHash);

  if (validationErrors) {
    return { user: null, errors: validationErrors };
  }

  // TODO: return user data from repository
  return { user: null, errors: null };
}

/************************
 * VALIDATION FUNCTIONS *
 ************************/

async function validateRegister(user) {

  // TODO: check if user with given email already exists
  const validationErrors = [];

  return validationErrors;
}

async function validateLogin(email, password, targetHash) {
  const validationErrors = [];

  // TODO: match password against hash

  return validationErrors;
}

export default {
  register,
  login,
};
