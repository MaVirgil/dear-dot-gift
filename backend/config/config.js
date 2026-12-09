// REBUILD_DATABASE should never be allowed to be true in production
const MODE = process.env.MODE === 'prod' ? 'prod' : 'dev';
const REBUILD_DATABASE = (
  MODE === 'dev' && process.env.REBUILD_DATABASE === 'true'
);

const config = {
  PORT: Number(process.env.PORT) || 8080,
  MODE: process.env.MODE,
  SESSION_SECRET: process.env.SESSION_SECRET,
  RESEND_KEY: process.env.RESEND_KEY,
  DISABLE_EMAIL: process.env.DISABLE_EMAIL === 'true',
  REBUILD_DATABASE,
  TEST_USER_EMAIL: process.env.TEST_USER_EMAIL,
  TEST_USER_PASSWORD: process.env.TEST_USER_PASSWORD,
};

// keys with values that should not be printed in plain text
const SECRET_KEYS = ['SESSION_SECRET', 'RESEND_KEY', 'TEST_USER_PASSWORD'];

function obfuscateValue(value) {
  if (value === undefined || value === '') return value;
  return '****';
}

if (MODE !== 'prod') {
  console.log('Loaded config:');
  Object.entries(config)
    .map(([key, value]) => [
      key,
      SECRET_KEYS.includes(key) ? obfuscateValue(value) : value,
    ])
    .forEach((item) => console.log(`${item[0]} = ${item[1]}`));
    console.log('----------------------');
}

export default config;
