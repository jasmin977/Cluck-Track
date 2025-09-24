import request from 'supertest';
import app from '../src/index';
import { openDb } from '../src/infrastructure/database/sqlite';

describe('Cage API (CAGE-01)', () => {
    let token: string;
    let cageId: number;

    beforeAll(async () => {
        // Reset the database for a clean test run
        const db = await openDb();
        await db.exec('DELETE FROM cages');
        await db.close();

        // Get a valid token
        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should not allow access without a token', async () => {
        const res = await request(app).get('/api/cages');
        expect(res.statusCode).toEqual(401);
    });

    it('should create a new cage', async () => {
        const res = await request(app)
            .post('/api/cages')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Test Cage 1' });
        
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Test Cage 1');
        cageId = res.body.id; // Save for later tests
    });

    it('should get all cages', async () => {
        const res = await request(app)
            .get('/api/cages')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        const createdCage = res.body.find((c: { id: number }) => c.id === cageId);
        expect(createdCage).toBeDefined();
        expect(createdCage.name).toBe('Test Cage 1');
    });

    it('should update a cage', async () => {
        const res = await request(app)
            .put(`/api/cages/${cageId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Updated Test Cage' });

        expect(res.statusCode).toEqual(200);
        expect(res.body.name).toBe('Updated Test Cage');
    });

    it('should return 404 when updating a non-existent cage', async () => {
        const res = await request(app)
            .put('/api/cages/999')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Non-existent' });
        
        expect(res.statusCode).toEqual(404);
    });

    it('should delete a cage', async () => {
        const res = await request(app)
            .delete(`/api/cages/${cageId}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(204);
    });

    it('should return 404 when deleting a non-existent cage', async () => {
        const res = await request(app)
            .delete(`/api/cages/999`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(404);
    });
});
