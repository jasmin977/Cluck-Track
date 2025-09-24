import request from 'supertest';
import app from '../src/index';
import { openDb } from '../src/infrastructure/database/sqlite';

describe('Expense API (EXP-01)', () => {
    let token: string;
    let expenseId: number;

    beforeAll(async () => {
        const db = await openDb();
        await db.exec('DELETE FROM expenses');
        await db.close();

        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should create a new expense', async () => {
        const expenseData = {
            date: '2025-09-16',
            category: 'Feed',
            cost: 50.75
        };
        const res = await request(app)
            .post('/api/expenses')
            .set('Authorization', `Bearer ${token}`)
            .send(expenseData);
        
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.category).toBe('Feed');
        expenseId = res.body.id;
    });

    it('should get all expenses', async () => {
        const res = await request(app)
            .get('/api/expenses')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(1);
    });

    it('should get expenses within a date range', async () => {
        // Create another expense for a different date
        await request(app)
            .post('/api/expenses')
            .set('Authorization', `Bearer ${token}`)
            .send({ date: '2025-09-17', category: 'Medicine', cost: 25 });

        const res = await request(app)
            .get('/api/expenses?startDate=2025-09-17&endDate=2025-09-17')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].category).toBe('Medicine');
    });

    it('should delete an expense', async () => {
        const res = await request(app)
            .delete(`/api/expenses/${expenseId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(204);
    });

    it('should return 404 when deleting a non-existent expense', async () => {
        const res = await request(app)
            .delete(`/api/expenses/999`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(404);
    });
});
