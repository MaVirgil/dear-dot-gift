import { z } from 'zod';
import errors from '../../lib/errors.js';

export function validateParams(schema) {
  return getValidationFunc('params', schema);
}

export function validateBody(schema) {
  return getValidationFunc('body', schema);
}

function getValidationFunc(type, schema) {

  if (type !== 'params' && type !== 'body') {
    throw new Error(
      'getValidationFunc(): argument "type" must have a value of "params" or "body"',
    );
  }
  
  return (req, res, next) => {
    const errorSourceDescription = type === 'params' ? 'request parameters' : 'body';

    const result = schema.safeParse(req[type]);

    if (!result.success) {
      const flatError = z.flattenError(result.error);

      if (flatError.formErrors.length > 0) {
        const { httpCode, body } = errors.INVALID_REQUEST(
          flatError.formErrors,
          errorSourceDescription,
        );
        return res.status(httpCode).send(body);
      } else {
        const { httpCode, body } = errors.VALIDATION_FAILED(
          flatError.fieldErrors,
          errorSourceDescription,
        );
        return res.status(httpCode).send(body);
      }
    }

    req[type] = result.data;
    next();
  };
}
