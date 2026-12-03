import { z } from 'zod';
import errors from '../../lib/errors.js';

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const { httpCode, body } = errors.VALIDATION_FAILED(
        z.flattenError(result.error).fieldErrors,
      );
      return res.status(httpCode).send(body);
    }

    req.body = result.data;
    next();
  }
}