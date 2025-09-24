import { User } from '../../domain/entities/User';

export interface IUserRepository {
    findByUsername(username: string): Promise<User | null>;
    save(user: Omit<User, 'id'>): Promise<User>;
}
