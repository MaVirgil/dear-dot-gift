function start(label = 'latency: ') {
  return {
    epoch: performance.now(),
    label: label,
  }
}

function end(timestamp) {
  const result = performance.now() - timestamp.epoch;
  return `${new Date().toISOString()} ${timestamp.label}: ${result.toFixed(2)}ms`
}

export default {
  start,
  end,
}