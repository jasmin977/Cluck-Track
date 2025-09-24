import request from 'supertest';
import app from '../src/index';
import { openDb } from '../src/infrastructure/database/sqlite';

describe('Expense Category API (EXP-02)', () => {
    let token: string;

    beforeAll(async () => {
        const db = await openDb();
        await db.exec('DELETE FROM expense_categories');
        await db.close();

        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should create a new category', async () => {
        const res = await request(app)
            .post('/api/expense-categories')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Feed' });
        
        expect(res.statusCode).toEqual(201);
        expect(res.body.name).toBe('Feed');
    });

    it('should prevent creating a duplicate category', async () => {
        const res = await request(app)
            .post('/api/expense-categories')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Feed' });

        expect(res.statusCode).toEqual(409);
    });

    it('should get all categories', async () => {
        // Add another category to test the list
        await request(app)
            .post('/api/expense-categories')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Medicine' });

        const res = await request(app)
            .get('/api/expense-categories')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(2);
        expect(res.body[0].name).toBe('Feed');
        expect(res.body[1].name).toBe('Medicine');
    });
});
