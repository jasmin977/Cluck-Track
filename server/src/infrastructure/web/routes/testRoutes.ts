/// <reference path="../../../types/express.d.ts" />
import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';

const testRouter = Router();

/**
 * @swagger
 * /api/test/protected:
 *   get:
 *     summary: Access a protected route
 *     tags: [Test]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success message if authenticated
 *       401:
 *         description: Unauthorized
 */
testRouter.get('/protected', authMiddleware, (req: Request, res: Response) => {
    res.json({ message: `Hello user ${req.user?.username}! This is a protected route.` });
});

export default testRouter;
