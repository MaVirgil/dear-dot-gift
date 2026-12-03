export default {
  INVALID_JSON: () => ({
    error: 'invalid_json',
    description: 'JSON body could not be parsed',
  }),
  VALIDATION_FAILED: (fields) => ({
    error: 'validation_failed',
    description:
      'body was rejected because it did not meet schema requirements',
    fields,
  }),
  EMAIL_TAKEN: () => ({
    error: 'email_taken',
    description: 'that email is already in use by another account',
    fields: {
      email: ['is already taken'],
    },
  }),
  INVALID_CREDENTIALS: () => ({
    error: 'invalid_credentials',
    description: 'incorrect username or password',
  }),
  UNAUTHORIZED: () => ({
    error: 'unauthorized',
    description: 'you must be logged in',
  }),
  NOT_FOUND: (path) => ({
    error: 'not_found',
    description: `${path} not found`,
  }),
  INTERNAL_ERROR: () => ({
    error: 'internal_server_error',
    description: 'something went wrong, please try again later',
  }),
};