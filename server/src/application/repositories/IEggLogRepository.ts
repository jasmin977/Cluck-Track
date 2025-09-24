import { EggLog } from "../../domain/entities/EggLog";

export interface IEggLogRepository {
  upsert(log: Omit<EggLog, "id">): Promise<EggLog>;
  findByDate(date: string): Promise<EggLog[]>;
  deleteLogsByCageId(id: number): Promise<boolean>;
}
