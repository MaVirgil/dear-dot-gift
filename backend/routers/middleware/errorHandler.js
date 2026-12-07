import errors from "../../lib/errors.js";

export function errorHandler() {
  return (err, req, res, next) => {
    if (res.headersSent) {
      return next(err);
    }

    if (err.expose) {

      if (err.type === 'entity.parse.failure') {
        const { httpCode, body } = errors.REQUEST_PARSE_FAILURE(err.message);
        return res.status(httpCode).send(body);
      } else {
        const { httpCode, body } = errors.BAD_REQUEST(err.message, err.status);
        return res.status(httpCode).send(body);
      }

    }
    
    console.log(`${req.method} ${req.path}:`, err);
    const { httpCode, body } = errors.INTERNAL_SERVER_ERROR();
    res.status(httpCode).send(body);
  }
}