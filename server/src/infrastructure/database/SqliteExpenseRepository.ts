import { IExpenseRepository } from '../../application/repositories/IExpenseRepository';
import { Expense } from '../../domain/entities/Expense';
import { openDb } from './sqlite';

export class SqliteExpenseRepository implements IExpenseRepository {
    async create(expense: Omit<Expense, 'id'>): Promise<Expense> {
        const db = await openDb();
        const sql = `INSERT INTO expenses (date, category, cost, notes, quantity, unit) VALUES (?, ?, ?, ?, ?, ?)`;
        const result = await db.run(sql, expense.date, expense.category, expense.cost, expense.notes, expense.quantity, expense.unit);
        return { id: result.lastID!, ...expense };
    }

    async findAll(filters: { startDate?: string, endDate?: string }): Promise<Expense[]> {
        const db = await openDb();
        let sql = 'SELECT * FROM expenses';
        const params: string[] = [];

        if (filters.startDate && filters.endDate) {
            sql += ' WHERE date BETWEEN ? AND ?';
            params.push(filters.startDate, filters.endDate);
        }
        
        sql += ' ORDER BY date DESC';

        return db.all<Expense[]>(sql, ...params);
    }

    async delete(id: number): Promise<boolean> {
        const db = await openDb();
        const result = await db.run('DELETE FROM expenses WHERE id = ?', id);
        return (result.changes ?? 0) > 0;
    }
}
