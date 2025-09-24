import { openDb } from './sqlite';

async function initDb() {
    const db = await openDb();
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS cages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS egg_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cageId INTEGER NOT NULL,
            date TEXT NOT NULL,
            count INTEGER NOT NULL,
            FOREIGN KEY (cageId) REFERENCES cages(id) ON DELETE CASCADE,
            UNIQUE(cageId, date)
        );

        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            date TEXT NOT NULL,
            category TEXT NOT NULL,
            cost REAL NOT NULL,
            notes TEXT,
            quantity REAL,
            unit TEXT
        );

        CREATE TABLE IF NOT EXISTS expense_categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE
        );
    `);
    console.log('Database initialized.');
}

initDb();
