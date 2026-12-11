import path from 'node:path';
import { seedDatabase } from './seed.js';
import { createDatabase, saveDatabase } from './database.js';

const dbFile = process.env.DATABASE_FILE || path.resolve(process.cwd(), 'data/banking.db');
const db = await createDatabase();
seedDatabase(db);
saveDatabase(db, dbFile);
db.close();
console.log(`Seeded database at ${dbFile}`);
