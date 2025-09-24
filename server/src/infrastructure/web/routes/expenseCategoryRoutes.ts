import { Router } from 'express';
import { ExpenseCategoryController } from '../controllers/ExpenseCategoryController';
import { SqliteExpenseCategoryRepository } from '../../database/SqliteExpenseCategoryRepository';
import { authMiddleware } from '../middleware/authMiddleware';

const expenseCategoryRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Expense Categories
 *   description: Management of expense categories
 */
expenseCategoryRouter.use(authMiddleware);

const categoryRepository = new SqliteExpenseCategoryRepository();
const categoryController = new ExpenseCategoryController(categoryRepository);

/**
 * @swagger
 * /api/expense-categories:
 *   post:
 *     summary: Create a new expense category
 *     tags: [Expense Categories]
 *     security: [ { bearerAuth: [] } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: 'Utilities' }
 *     responses:
 *       201: { description: 'Category created successfully' }
 *       400: { description: 'Name is required' }
 *       409: { description: 'Category already exists' }
 */
expenseCategoryRouter.post('/', (req, res) => categoryController.createCategory(req, res));

/**
 * @swagger
 * /api/expense-categories:
 *   get:
 *     summary: Get all expense categories
 *     tags: [Expense Categories]
 *     security: [ { bearerAuth: [] } ]
 *     responses:
 *       200: { description: 'A list of expense categories' }
 */
expenseCategoryRouter.get('/', (req, res) => categoryController.getAllCategories(req, res));

export default expenseCategoryRouter;