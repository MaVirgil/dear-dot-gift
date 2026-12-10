export default function monitor(req, res, next) {
  const start = performance.now();
  res.on('finish', () => {
    const finish = performance.now();
    const resultMs = finish - start;
    console.log(`${req.method} ${req.path}: ${resultMs.toFixed(2)}ms`)
  });
  next();
}