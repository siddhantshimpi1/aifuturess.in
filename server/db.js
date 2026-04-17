import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import initSqlJs from 'sql.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const dbFile = path.join(dataDir, 'aifuturess.sqlite');
const wasmPath = path.join(rootDir, 'node_modules', 'sql.js', 'dist', 'sql-wasm.wasm');

let dbPromise;

function persist(database) {
  const data = database.export();
  const buffer = Buffer.from(data);
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(dbFile, buffer);
}

export async function getDb() {
  if (dbPromise) return dbPromise;
  dbPromise = (async () => {
    const SQL = await initSqlJs({
      locateFile: (file) => {
        if (file.endsWith('.wasm') && fs.existsSync(wasmPath)) return wasmPath;
        return path.join(rootDir, 'node_modules', 'sql.js', 'dist', file);
      },
    });
    let database;
    if (fs.existsSync(dbFile)) {
      const file = fs.readFileSync(dbFile);
      database = new SQL.Database(file);
    } else {
      database = new SQL.Database();
    }

    database.run(`
      CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        message TEXT,
        payload TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    database.run(`
      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        subject TEXT,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);

    persist(database);
    return database;
  })();
  return dbPromise;
}

export function saveDb(database) {
  persist(database);
}
