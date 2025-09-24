import { Cage } from '../../domain/entities/Cage';

export interface ICageRepository {
    create(cage: Omit<Cage, 'id'>): Promise<Cage>;
    findAll(): Promise<Cage[]>;
    findById(id: number): Promise<Cage | null>;
    update(id: number, cage: Partial<Omit<Cage, 'id'>>): Promise<Cage | null>;
    delete(id: number): Promise<boolean>;
}
