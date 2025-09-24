import { ICageRepository } from '../../application/repositories/ICageRepository';
import { Cage } from '../../domain/entities/Cage';
import { openDb } from './sqlite';

export class SqliteCageRepository implements ICageRepository {
    async create(cage: Omit<Cage, 'id'>): Promise<Cage> {
        const db = await openDb();
        const result = await db.run('INSERT INTO cages (name) VALUES (?)', cage.name);
        return { id: result.lastID!, name: cage.name };
    }

    async findAll(): Promise<Cage[]> {
        const db = await openDb();
        return db.all<Cage[]>('SELECT * FROM cages');
    }

    async findById(id: number): Promise<Cage | null> {
        const db = await openDb();
        const cage = await db.get<Cage>('SELECT * FROM cages WHERE id = ?', id);
        return cage || null;
    }

    async update(id: number, cage: Partial<Omit<Cage, 'id'>>): Promise<Cage | null> {
        const db = await openDb();
        await db.run('UPDATE cages SET name = ? WHERE id = ?', cage.name, id);
        return this.findById(id);
    }

    async delete(id: number): Promise<boolean> {
        const db = await openDb();
        const result = await db.run('DELETE FROM cages WHERE id = ?', id);
        return (result.changes ?? 0) > 0;
    }
}
