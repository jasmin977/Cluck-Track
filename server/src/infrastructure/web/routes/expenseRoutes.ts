import { Router } from "express";
import { ExpenseController } from "../controllers/ExpenseController";
import { SqliteExpenseRepository } from "../../database/SqliteExpenseRepository";
import { authMiddleware } from "../middleware/authMiddleware";
import { ReportController } from "../controllers/ReportController";

const expenseRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Expenses
 *   description: Expense management
 */
expenseRouter.use(authMiddleware);

const expenseRepository = new SqliteExpenseRepository();
const expenseController = new ExpenseController(expenseRepository);

/**
 * @swagger
 * /api/expenses:
 *   post:
 *     summary: Create a new expense
 *     tags: [Expenses]
 *     security: [ { bearerAuth: [] } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [date, category, cost]
 *             properties:
 *               date: { type: string, format: date, example: '2025-09-16' }
 *               category: { type: string, example: 'Feed' }
 *               cost: { type: number, example: 50.75 }
 *               notes: { type: string, example: '50kg bag of layer feed' }
 *               quantity: { type: number, example: 50 }
 *               unit: { type: string, example: 'kg' }
 *     responses:
 *       201: { description: 'Expense created successfully' }
 *       400: { description: 'Missing required fields' }
 */
expenseRouter.post("/", (req, res) =>
  expenseController.createExpense(req, res)
);

/**
 * @swagger
 * /api/expenses:
 *   get:
 *     summary: Get all expenses, optionally filtered by a date range
 *     tags: [Expenses]
 *     security: [ { bearerAuth: [] } ]
 *     parameters:
 *       - { in: query, name: startDate, schema: { type: string, format: date, example: '2025-09-01' } }
 *       - { in: query, name: endDate, schema: { type: string, format: date, example: '2025-09-30' } }
 *     responses:
 *       200: { description: 'A list of expenses' }
 */
expenseRouter.get("/", (req, res) =>
  expenseController.getAllExpenses(req, res)
);

expenseRouter.post(
  "/summarize",
  (req, res) => ReportController.summarizeExpenses
);

/**
 * @swagger
 * /api/expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     tags: [Expenses]
 *     security: [ { bearerAuth: [] } ]
 *     parameters: [ { in: path, name: id, required: true, schema: { type: integer } } ]
 *     responses:
 *       204: { description: 'Expense deleted successfully' }
 *       404: { description: 'Expense not found' }
 */
expenseRouter.delete("/:id", (req, res) =>
  expenseController.deleteExpense(req, res)
);

export default expenseRouter;
