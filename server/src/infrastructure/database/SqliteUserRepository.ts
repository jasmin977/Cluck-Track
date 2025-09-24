import { IUserRepository } from '../../application/repositories/IUserRepository';
import { User } from '../../domain/entities/User';
import { openDb } from './sqlite';

export class SqliteUserRepository implements IUserRepository {
    async findByUsername(username: string): Promise<User | null> {
        const db = await openDb();
        const user = await db.get<User>('SELECT * FROM users WHERE username = ?', username);
        return user || null;
    }

    async save(user: Omit<User, 'id'>): Promise<User> {
        const db = await openDb();
        const result = await db.run('INSERT INTO users (username, password) VALUES (?, ?)', user.username, user.password);
        return { id: result.lastID!, ...user };
    }
}
