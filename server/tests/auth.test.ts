import request from 'supertest';
import app from '../src/index'; // The express app

describe('POST /api/auth/login', () => {

    it('should return a JWT for valid credentials', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'admin',
                password: 'password'
            });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
    });

    it('should return 401 for invalid password', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                username: 'admin',
                password: 'wrongpassword'
            });
        expect(res.statusCode).toEqual(401);
    });
});
