import { IEggLogRepository } from "../../application/repositories/IEggLogRepository";
import { EggLog } from "../../domain/entities/EggLog";
import { openDb } from "./sqlite";

export class SqliteEggLogRepository implements IEggLogRepository {
  async upsert(log: Omit<EggLog, "id">): Promise<EggLog> {
    const db = await openDb();

    // Use SQLite's UPSERT capability
    const sql = `
            INSERT INTO egg_logs (cageId, date, count)
            VALUES (?, ?, ?)
            ON CONFLICT(cageId, date) DO UPDATE SET count = excluded.count;
        `;

    await db.run(sql, log.cageId, log.date, log.count);

    // Return the inserted/updated row
    const updatedLog = await db.get<EggLog>(
      "SELECT * FROM egg_logs WHERE cageId = ? AND date = ?",
      log.cageId,
      log.date
    );

    return updatedLog!;
  }

  async findByDate(date: string): Promise<EggLog[]> {
    const db = await openDb();
    return db.all<EggLog[]>("SELECT * FROM egg_logs WHERE date = ?", date);
  }
  async deleteLogsByCageId(id: number): Promise<boolean> {
    const db = await openDb();
    const result = await db.run("DELETE FROM egg_logs WHERE cageId = ?", id);
    return result && result.changes ? result.changes > 0 : false;
  }
}
