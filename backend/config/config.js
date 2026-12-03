const config = {
  PORT: Number(process.env.PORT) || 8080,
  MODE: process.env.MODE || 'dev',
  SESSION_SECRET: process.env.SESSION_SECRET,
  RESEND_KEY: process.env.RESEND_KEY,
  DISABLE_EMAIL: process.env.DISABLE_EMAIL === 'true',
};

// keys with values that should not be printed in plain text
const SECRET_KEYS = ['SESSION_SECRET', 'RESEND_KEY', 'TEST_USER_PASSWORD'];

function obfuscateValue(value) {
  if (value === undefined || value === '') return value;
  return '****';
}

console.log('Loaded config:');
Object.entries(config)
  .map(([key, value]) => [
    key,
    SECRET_KEYS.includes(key) ? obfuscateValue(value) : value,
  ])
  .forEach((item) => console.log(`${item[0]} = ${item[1]}`));

export default config;
