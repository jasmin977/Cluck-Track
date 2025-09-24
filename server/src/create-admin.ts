import { SqliteUserRepository } from './infrastructure/database/SqliteUserRepository';
import bcrypt from 'bcryptjs';

async function createAdmin() {
    const repo = new SqliteUserRepository();
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync('password', salt);

    try {
        const admin = await repo.save({ username: 'admin', password: hashedPassword });
        console.log('Admin user created:', admin);
    } catch (error) {
        console.error('Admin user may already exist.', error);
    }
}

createAdmin();
