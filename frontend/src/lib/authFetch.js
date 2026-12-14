import { fetchHelper } from "./fetchHelper.js";

async function login(email, password) {
  return await fetchHelper(
    '/api/auth/login', 
    'POST',
    { email, password }, 
  );
}

async function register(email, password, firstName, lastName) {
  return await fetchHelper(
    '/api/auth/register', 
    'POST',
    { email, password, firstName, lastName }, 
  );
}

async function logout() {
  return await fetchHelper(
    '/api/auth/logout',
    'POST'
  );
}

async function fetchCurrentUser() {
  return await fetchHelper('/api/auth/me');
}



export default {
  login,
  register,
  logout,
  fetchCurrentUser,
};
