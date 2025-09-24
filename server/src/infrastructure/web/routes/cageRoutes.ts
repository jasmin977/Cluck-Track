import { Router } from "express";
import { CageController } from "../controllers/CageController";
import { SqliteCageRepository } from "../../database/SqliteCageRepository";
import { authMiddleware } from "../middleware/authMiddleware";
import { SqliteEggLogRepository } from "../../database/SqliteEggLogRepository";

const cageRouter = Router();
const cageRepository = new SqliteCageRepository();
const eggLogRepository = new SqliteEggLogRepository();
const cageController = new CageController(cageRepository, eggLogRepository);

/**
 * @swagger
 * tags:
 *   name: Cages
 *   description: Cage management
 */
cageRouter.use(authMiddleware);

/**
 * @swagger
 * /api/cages:
 *   post:
 *     summary: Create a new cage
 *     tags: [Cages]
 *     security: [ { bearerAuth: [] } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: 'A-01' }
 *     responses:
 *       201: { description: 'Cage created successfully' }
 *       400: { description: 'Name is required' }
 *       401: { description: 'Unauthorized' }
 */
cageRouter.post("/", (req, res) => cageController.createCage(req, res));

/**
 * @swagger
 * /api/cages:
 *   get:
 *     summary: Get all cages
 *     tags: [Cages]
 *     security: [ { bearerAuth: [] } ]
 *     responses:
 *       200: { description: 'A list of cages' }
 *       401: { description: 'Unauthorized' }
 */
cageRouter.get("/", (req, res) => cageController.getAllCages(req, res));

/**
 * @swagger
 * /api/cages/{id}:
 *   put:
 *     summary: Update a cage
 *     tags: [Cages]
 *     security: [ { bearerAuth: [] } ]
 *     parameters: [ { in: path, name: id, required: true, schema: { type: integer } } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: 'A-02' }
 *     responses:
 *       200: { description: 'Cage updated successfully' }
 *       400: { description: 'Name is required' }
 *       404: { description: 'Cage not found' }
 *       401: { description: 'Unauthorized' }
 */
cageRouter.put("/:id", (req, res) => cageController.updateCage(req, res));

/**
 * @swagger
 * /api/cages/{id}:
 *   delete:
 *     summary: Delete a cage
 *     tags: [Cages]
 *     security: [ { bearerAuth: [] } ]
 *     parameters: [ { in: path, name: id, required: true, schema: { type: integer } } ]
 *     responses:
 *       204: { description: 'Cage deleted successfully' }
 *       404: { description: 'Cage not found' }
 *       401: { description: 'Unauthorized' }
 */
cageRouter.delete("/:id", (req, res) => cageController.deleteCage(req, res));

export default cageRouter;
