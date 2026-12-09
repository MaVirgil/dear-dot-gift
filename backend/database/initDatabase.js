import '../config/env.js';
import db from './sqliteConnection.js';
import { seedData } from './seed.js';
import readline from 'node:readline/promises';

// confirm with user before resetting database if no -y flag is present

if (!process.argv.includes('--y')) {
  let confirmed = false;
  const confirmations = ['y', 'yes'];

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const answer = await rl.question(
    'This action will re-initialize the database. All data will be lost. continue? Y/N: ',
  );
  rl.close();

  if (confirmations.includes(answer.toLowerCase())) {
    confirmed = true;
  }

  if (!confirmed) {
    console.log('cancelling...');
    process.exit(0);
  }
}

const schema = `

  DROP TABLE IF EXISTS users;
  DROP TABLE IF EXISTS user_data;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE COLLATE NOCASE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    password_hash TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS user_data (
    user_id INTEGER PRIMARY KEY,
    value TEXT NOT NULL CHECK (json_valid(value)),
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
  );
`;

console.log('creating database tables if not present...');
db.exec(schema);

if (process.argv.includes('--seed')) {
  console.log('seeding testUser data...');
  await seedData();
}

const amountUsersRows = db.prepare(`SELECT COUNT(*) FROM users`)
  .get()['COUNT(*)'];
const amountUserDataRows = db.prepare(`SELECT COUNT(*) FROM user_data`)
  .get()['COUNT(*)'];

console.log('Done creating database.');
console.log(`Rows in users table: ${amountUsersRows}`);
console.log(`Rows in user_data table: ${amountUserDataRows}`);
