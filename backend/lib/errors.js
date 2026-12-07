export default {
  INVALID_JSON: () => ({
    body: {
      error: 'invalid_json',
      description: 'JSON body could not be parsed',
    },
    httpCode: 400,
  }),
  INVALID_REQUEST: (details, source = 'content') => ({
    body: {
      error: 'invalid_request',
      description: `request was rejected because ${source} did not meet schema requirements`,
      details,
    },
    httpCode: 400,
  }),
  VALIDATION_FAILED: (fields, source = 'content') => ({
    body: {
      error: 'validation_failed',
      description: `request was rejected because ${source} did not meet schema requirements`,
      details: fields,
    },
    httpCode: 400,
  }),
  INVALID_REFERENCE: (details) => ({
    body: {
      error: 'invalid_reference',
      description: `request was rejected because it references one or more IDs that were not found`,
      details,
    },
    httpCode: 400,
  }),
  EMAIL_TAKEN: () => ({
    body: {
      error: 'email_taken',
      description: 'that email is already in use by another account',
      details: {
        email: ['is already taken'],
      },
    },
    httpCode: 400,
  }),
  INVALID_CREDENTIALS: () => ({
    body: {
      error: 'invalid_credentials',
      description: 'incorrect email or password',
    },
    httpCode: 401,
  }),
  UNAUTHORIZED: () => ({
    body: {
      error: 'unauthorized',
      description: 'you must be logged in',
    },
    httpCode: 401,
  }),
  NOT_FOUND: (path) => ({
    body: {
      error: 'not_found',
      description: `${path} not found`,
    },
    httpCode: 404,
  }),
  INTERNAL_SERVER_ERROR: () => ({
    body: {
      error: 'internal_server_error',
      description: 'something went wrong, please try again later',
    },
    httpCode: 500,
  }),
};
