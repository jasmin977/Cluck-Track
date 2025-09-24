import { ExpenseCategory } from '../../domain/entities/ExpenseCategory';

export interface IExpenseCategoryRepository {
    create(category: Omit<ExpenseCategory, 'id'>): Promise<ExpenseCategory>;
    findAll(): Promise<ExpenseCategory[]>;
}
