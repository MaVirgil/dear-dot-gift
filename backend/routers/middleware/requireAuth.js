import errors from "../../lib/errors.js";

export default function requireAuth(req, res, next) {
  // TODO: use sessions once implemented
  req.userId = 1;

  next();
}