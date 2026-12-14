export async function fetchHelper(
  endpoint,
  method = 'GET',
  body,
  contentType = 'application/json',
) {

  const TIMEOUT_ABORT_THRESHOLD_MS = 10000;

  const options = {
    method,
    credentials: 'include',
    headers: {},
    signal: AbortSignal.timeout(TIMEOUT_ABORT_THRESHOLD_MS),
  };

  if (body !== undefined) {
    options.body = JSON.stringify(body);
    options.headers['content-type'] = contentType;
  }

  let response;
  try {
    response = await fetch(endpoint, options);
  } catch (error) {
    return {
      data: null,
      error: {
        error: 'network_error',
        description: error.message,
      },
    };
  }

  const responseIsJson = response
    .headers
    .get('content-type')
    ?.includes('application/json');
  
  const responseBody = responseIsJson ? await response.json() : null;

  if (!response.ok) {

    // if response body has 'error' field we know it has the correct shape from the server
    const error = responseBody?.error
    ? responseBody
    : {
      error: 'http_error',
      description: `${response.status} ${response.statusText}`,
    }

    return { data: null, error }
  }

  return { data: responseBody?.data ?? null, error: null };
}