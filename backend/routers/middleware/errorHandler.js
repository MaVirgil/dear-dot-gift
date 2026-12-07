import errors from "../../lib/errors.js";

export function errorHandler() {
  return (err, req, res, next) => {
    if (res.headersSent) {
      return next(err);
    }

    if (err.expose) {
      const { httpCode, body } = errors.REQUEST_PARSE_FAILURE(err.message);
      return res.status(httpCode).send(body);
    }
    
    console.log('an unexpected error occured:', err);
    const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
    res.status(httpCode).send(body);
  }
}