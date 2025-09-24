import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// This is a top-level await. It requires your module to be ES2022 or later, and tsconfig target to be es2017+.
export async function openDb() {
  return open({
    filename: './clucktrack.db',
    driver: sqlite3.Database
  });
}
