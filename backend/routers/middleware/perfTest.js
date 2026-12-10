import perfomanceLogger from "../../lib/perfomanceLogger.js";

export default function monitor(req, res, next) {
  const start = perfomanceLogger.start(`${req.method} ${req.path}`);
  res.on('finish', () => {
    const result = perfomanceLogger.end(start);
    console.log(result)
  });
  next();
}