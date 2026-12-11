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

async function fetchHelper(
  endpoint, 
  method = 'GET',
  body, 
  contentType = 'application/json'
) {
  try {

    const fetchOptions = {
      credentials: 'include',
      method: method,
      headers: {},
    }

    if (body) {
      fetchOptions.body = JSON.stringify(body);
      fetchOptions.headers['content-type'] = contentType;
    }

    const response = await fetch(endpoint, fetchOptions);

    const result = response.headers.get('content-type')?.includes('application/json') ? 
      await response.json() : 
      null;

    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}

export default {
  login,
  register,
  logout,
  fetchCurrentUser,
};
