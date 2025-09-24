import { Expense } from '../../domain/entities/Expense';

export interface IExpenseRepository {
    create(expense: Omit<Expense, 'id'>): Promise<Expense>;
    findAll(filters: { startDate?: string, endDate?: string }): Promise<Expense[]>;
    delete(id: number): Promise<boolean>;
}
