import request from 'supertest';
import app from '../src/index';
import { openDb } from '../src/infrastructure/database/sqlite';
import { Cage } from '../src/domain/entities/Cage';

describe('Egg Log API (EGG-01)', () => {
    let token: string;
    let testCage: Cage;

    beforeAll(async () => {
        const db = await openDb();
        await db.exec('DELETE FROM egg_logs');
        await db.exec('DELETE FROM cages');
        await db.close();

        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;

        const cageRes = await request(app)
            .post('/api/cages')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'EGG-LOG-TEST-CAGE' });
        testCage = cageRes.body;
    });

    it('should create a new egg log (upsert)', async () => {
        const logData = { cageId: testCage.id, date: '2025-09-15', count: 10 };
        const res = await request(app)
            .post('/api/egg-logs')
            .set('Authorization', `Bearer ${token}`)
            .send(logData);

        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('id');
        expect(res.body.count).toBe(10);
    });

    it('should update an existing egg log (upsert)', async () => {
        const logData = { cageId: testCage.id, date: '2025-09-15', count: 12 };
        const res = await request(app)
            .post('/api/egg-logs')
            .set('Authorization', `Bearer ${token}`)
            .send(logData);

        expect(res.statusCode).toEqual(200);
        expect(res.body.count).toBe(12);
    });

    it('should get logs by date', async () => {
        const res = await request(app)
            .get('/api/egg-logs?date=2025-09-15')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBe(1);
        expect(res.body[0].count).toBe(12);
    });

    it('should return 400 for missing data on upsert', async () => {
        const res = await request(app)
            .post('/api/egg-logs')
            .set('Authorization', `Bearer ${token}`)
            .send({ cageId: testCage.id, date: '2025-09-16' }); // count is missing

        expect(res.statusCode).toEqual(400);
    });

    it('should return 400 for invalid date on get', async () => {
        const res = await request(app)
            .get('/api/egg-logs?date=invalid-date')
            .set('Authorization', `Bearer ${token}`);

        expect(res.statusCode).toEqual(400);
    });
});
