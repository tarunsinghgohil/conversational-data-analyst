import fs from 'node:fs';
import path from 'node:path';
import initSqlJs, { Database } from 'sql.js';

export async function createDatabase(databaseFile?: string): Promise<Database> {
  const candidates = [
    path.resolve(process.cwd(), 'node_modules/sql.js/dist'),
    path.resolve(process.cwd(), '../node_modules/sql.js/dist')
  ];
  const wasmDir = candidates.find((candidate) => fs.existsSync(candidate)) || candidates[0];
  const SQL = await initSqlJs({
    locateFile: (file) => path.join(wasmDir, file)
  });
  if (databaseFile && fs.existsSync(databaseFile)) {
    return new SQL.Database(fs.readFileSync(databaseFile));
  }
  return new SQL.Database();
}

export function saveDatabase(db: Database, databaseFile: string): void {
  fs.mkdirSync(path.dirname(databaseFile), { recursive: true });
  fs.writeFileSync(databaseFile, Buffer.from(db.export()));
}
