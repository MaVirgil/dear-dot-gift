export default function monitor(req, res, next) {
  performance.mark('start');
  res.on('finish', () => {
    performance.mark('end');
    const measure = performance.measure('request time', 'start', 'end');
    console.log(`${req.method} ${req.path}: ${measure.duration.toFixed(2)}ms`)
    performance.clearMarks();
    performance.clearMeasures();
  });
  next();
}