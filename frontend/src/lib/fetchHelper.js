export async function fetchHelper(
  endpoint,
  method = 'GET',
  body,
  contentType = 'application/json',
) {
  try {
    const fetchOptions = {
      credentials: 'include',
      method: method,
      headers: {},
    };

    if (body) {
      fetchOptions.body = JSON.stringify(body);
      fetchOptions.headers['content-type'] = contentType;
    }

    const response = await fetch(endpoint, fetchOptions);

    const result = response.headers
      .get('content-type')
      ?.includes('application/json')
      ? await response.json()
      : null;

    return { result, error: null };
  } catch (error) {
    return { result: null, error };
  }
}