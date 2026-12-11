import fs from 'node:fs';
import path from 'node:path';
import { createDatabase, saveDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import { createApp } from './app.js';

const port = Number(process.env.PORT || 3001);
const dbFile = process.env.DATABASE_FILE || path.resolve(process.cwd(), 'data/banking.db');
const db = await createDatabase(dbFile);
if (!fs.existsSync(dbFile)) {
  seedDatabase(db);
  saveDatabase(db, dbFile);
}
createApp(db).listen(port, () => console.log(`API listening on http://127.0.0.1:${port}`));
