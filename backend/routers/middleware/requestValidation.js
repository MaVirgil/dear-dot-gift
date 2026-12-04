import { z } from 'zod';
import errors from '../../lib/errors.js';

export function validateParams(schema) {
  // TODO: add global error handling on malformed JSON body
  return (req, res, next) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const { httpCode, body } = errors.VALIDATION_FAILED(
        'params',
        z.flattenError(result.error).fieldErrors,
      );
      return res.status(httpCode).send(body);
    }

    req.params = result.data;
    next();
  }
}

export function validateBody(schema) {
  // TODO: add global error handling on malformed JSON body
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const { httpCode, body } = errors.VALIDATION_FAILED(
        'body',
        z.flattenError(result.error).fieldErrors,
      );
      return res.status(httpCode).send(body);
    }

    req.body = result.data;
    next();
  }
}
