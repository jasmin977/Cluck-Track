import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { SqliteUserRepository } from '../../database/SqliteUserRepository';

const authRouter = Router();

const userRepository = new SqliteUserRepository();
const authController = new AuthController(userRepository);

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User authentication
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Logs in a user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: password
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       400:
 *         description: Missing username or password
 *       401:
 *         description: Invalid credentials
 */
authRouter.post('/login', (req, res) => authController.login(req, res));

export default authRouter;
