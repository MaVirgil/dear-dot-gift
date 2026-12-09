import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// check if 'data' directory exists, if not, create it
const dataDir = path.resolve(import.meta.dirname, './data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

const DB_PATH = path.resolve(dataDir, './dear.db');

const db = new DatabaseSync(DB_PATH, {
  enableForeignKeyConstraints: true,
});

function transaction(callback) {
  db.exec('BEGIN');
  try {
    callback();
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export { db, transaction };
