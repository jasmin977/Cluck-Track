import { Request, Response } from 'express';
import { IExpenseCategoryRepository } from '../../../application/repositories/IExpenseCategoryRepository';

export class ExpenseCategoryController {
    constructor(private categoryRepository: IExpenseCategoryRepository) {}

    async createCategory(req: Request, res: Response): Promise<Response> {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Name is required.' });
        }
        try {
            const newCategory = await this.categoryRepository.create({ name });
            return res.status(201).json(newCategory);
        } catch (error: any) {
            if (error.code === 'SQLITE_CONSTRAINT') {
                return res.status(409).json({ message: 'Category already exists.' });
            }
            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    async getAllCategories(req: Request, res: Response): Promise<Response> {
        const categories = await this.categoryRepository.findAll();
        return res.json(categories);
    }
}
