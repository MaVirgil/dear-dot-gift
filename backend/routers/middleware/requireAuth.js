import errors from "../../lib/errors.js";

export default function requireAuth() {
  return (req, res, next) => {

    if (!req.session.userId) {
      const { httpCode, body } = errors.UNAUTHORIZED();
      return res.status(httpCode).send(body);
    }

    req.userId = req.session.userId;
    next();
  }
}