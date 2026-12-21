export default {
  REQUEST_PARSE_FAILURE: (message) => ({
    body: {
      error: 'request_parse_failure',
      description: `request could not be parsed: ${message}`,
    },
    httpCode: 400,
  }),
  BAD_REQUEST: (message, code) => ({
    body: {
      error: 'bad_request',
      description: `request could not be processed: ${message}`,
    },
    httpCode: code,
  }),
  TOO_MANY_REQUESTS: () => ({
    body: {
      error: 'too_many_requests',
      description: `you're doing that too much`,
    },
    httpCode: 429,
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
      fields,
    },
    httpCode: 400,
  }),
  INVALID_REFERENCE: (fields) => ({
    body: {
      error: 'invalid_reference',
      description: `request was rejected because it references one or more IDs that were not found`,
      fields,
    },
    httpCode: 400,
  }),
  EMAIL_TAKEN: () => ({
    body: {
      error: 'email_taken',
      description: 'that email is already in use by another account',
      fields: {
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
