import crypto from 'node:crypto';

function generate() {
  return crypto.randomUUID();
}

export default {
  generate,
}