/*********************
 * EXPOSED FUNCTIONS *
 *********************/

async function register(user) {
  const validationErrors = validateRegister(user);

  if (validationErrors) {
    return { user: null, errors: validationErrors };
  }

  // TODO: generate bcrypt salted + hashed password

  // TODO: insert into repository

  // TODO: return created user object
  return { user: null, errors: null };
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
  const validationErrors = [];

  if (!user) {
    throw new Error(
      'validateRegister(): user argument was undefined or missing',
    );
  }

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
