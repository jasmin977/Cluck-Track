import { Router } from 'express';
import { EggLogController } from '../controllers/EggLogController';
import { SqliteEggLogRepository } from '../../database/SqliteEggLogRepository';
import { authMiddleware } from '../middleware/authMiddleware';

const eggLogRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Egg Logs
 *   description: Egg logging management
 */
eggLogRouter.use(authMiddleware);

const eggLogRepository = new SqliteEggLogRepository();
const eggLogController = new EggLogController(eggLogRepository);

/**
 * @swagger
 * /api/egg-logs:
 *   post:
 *     summary: Create or update an egg log for a specific cage and date (upsert).
 *     tags: [Egg Logs]
 *     security: [ { bearerAuth: [] } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [cageId, date, count]
 *             properties:
 *               cageId: { type: integer, example: 1 }
 *               date: { type: string, format: date, example: '2025-09-15' }
 *               count: { type: integer, example: 12 }
 *     responses:
 *       200: { description: 'Log created or updated successfully' }
 *       400: { description: 'Invalid or missing data' }
 *       401: { description: 'Unauthorized' }
 */
eggLogRouter.post('/', (req, res) => eggLogController.upsertLog(req, res));

/**
 * @swagger
 * /api/egg-logs:
 *   get:
 *     summary: Get all egg logs for a specific date.
 *     tags: [Egg Logs]
 *     security: [ { bearerAuth: [] } ]
 *     parameters:
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *           example: '2025-09-15'
 *     responses:
 *       200: { description: 'A list of egg logs for the given date' }
 *       400: { description: 'A valid date query parameter is required' }
 *       401: { description: 'Unauthorized' }
 */
eggLogRouter.get('/', (req, res) => eggLogController.getLogsByDate(req, res));

export default eggLogRouter;