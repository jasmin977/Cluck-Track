import { IExpenseCategoryRepository } from '../../application/repositories/IExpenseCategoryRepository';
import { ExpenseCategory } from '../../domain/entities/ExpenseCategory';
import { openDb } from './sqlite';

export class SqliteExpenseCategoryRepository implements IExpenseCategoryRepository {
    async create(category: Omit<ExpenseCategory, 'id'>): Promise<ExpenseCategory> {
        const db = await openDb();
        const sql = `INSERT INTO expense_categories (name) VALUES (?)`;
        const result = await db.run(sql, category.name);
        return { id: result.lastID!, name: category.name };
    }

    async findAll(): Promise<ExpenseCategory[]> {
        const db = await openDb();
        return db.all<ExpenseCategory[]>('SELECT * FROM expense_categories ORDER BY name');
    }
}
