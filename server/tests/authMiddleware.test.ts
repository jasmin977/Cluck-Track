import request from 'supertest';
import app from '../src/index';

describe('Authentication Middleware', () => {
    let token: string;

    beforeAll(async () => {
        // Get a valid token before running tests
        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password' });
        token = res.body.token;
    });

    it('should return 401 if no token is provided', async () => {
        const res = await request(app).get('/api/test/protected');
        expect(res.statusCode).toEqual(401);
        expect(res.body.message).toBe('Authorization token required.');
    });

    it('should return 401 for an invalid token', async () => {
        const res = await request(app)
            .get('/api/test/protected')
            .set('Authorization', 'Bearer invalidtoken');
        expect(res.statusCode).toEqual(401);
        expect(res.body.message).toBe('Invalid or expired token.');
    });

    it('should allow access with a valid token', async () => {
        const res = await request(app)
            .get('/api/test/protected')
            .set('Authorization', `Bearer ${token}`);
        expect(res.statusCode).toEqual(200);
        expect(res.body.message).toContain('Hello user admin');
    });
});
