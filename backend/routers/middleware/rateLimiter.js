import errors from "../../lib/errors.js";

const ONE_MINUTE_MS = 60 * 1000;

// TODO: make options into an object, and implement top-level ip-based rate limiter in app.js
export function rateLimiter(maxRequestsPerMinute, customKeyFunction, excludePaths = []) {
  const limiterMap = new Map();

  
  return (req, res, next) => {

    if (excludePaths.includes(req.path)) {
      return next();
    }

    const mapKey = customKeyFunction?.(req) ?? req.ip;
    const target = limiterMap.get(mapKey);

    if (!target) {
      setTimeout(
        () => {
          limiterMap.delete(mapKey);
        },
        ONE_MINUTE_MS
      )
    }

    const currentValue = target ?? 0;
    
    if (currentValue >= maxRequestsPerMinute) {
      const { httpCode, body } = errors.TOO_MANY_REQUESTS();
      return res.status(httpCode).send(body);
    }

    limiterMap.set(mapKey, currentValue + 1);
    next();
  }
}