import { Request, Response } from 'express';
import { IExpenseRepository } from '../../../application/repositories/IExpenseRepository';

export class ExpenseController {
    constructor(private expenseRepository: IExpenseRepository) {}

    async createExpense(req: Request, res: Response): Promise<Response> {
        const { date, category, cost, notes, quantity, unit } = req.body;

        if (!date || !category || cost === undefined) {
            return res.status(400).json({ message: 'Date, category, and cost are required.' });
        }

        const newExpense = await this.expenseRepository.create({ date, category, cost, notes, quantity, unit });
        return res.status(201).json(newExpense);
    }

    async getAllExpenses(req: Request, res: Response): Promise<Response> {
        const { startDate, endDate } = req.query;
        const expenses = await this.expenseRepository.findAll({ 
            startDate: startDate as string | undefined,
            endDate: endDate as string | undefined
        });
        return res.json(expenses);
    }

    async deleteExpense(req: Request, res: Response): Promise<Response> {
        const { id } = req.params;
        const success = await this.expenseRepository.delete(Number(id));
        if (!success) {
            return res.status(404).json({ message: 'Expense not found.' });
        }
        return res.status(204).send();
    }
}
