import { Request, Response } from "express";
import { IEggLogRepository } from "../../../application/repositories/IEggLogRepository";

export class EggLogController {
  constructor(private eggLogRepository: IEggLogRepository) {}

  async upsertLog(req: Request, res: Response): Promise<Response> {
    const { cageId, date, count } = req.body;

    if (cageId === undefined || !date || count === undefined) {
      return res
        .status(400)
        .json({ message: "cageId, date, and count are required." });
    }

    // Basic validation
    if (typeof count !== "number" || count < 0) {
      return res
        .status(400)
        .json({ message: "Count must be a non-negative number." });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res
        .status(400)
        .json({ message: "Date must be in YYYY-MM-DD format." });
    }

    const log = await this.eggLogRepository.upsert({ cageId, date, count });
    return res.status(200).json(log); // 200 OK because it could be an update
  }

  async getLogsByDate(req: Request, res: Response): Promise<Response> {
    const { date } = req.query;
    let dateday = req.query.date as string;
    if (!dateday) {
      // default to today in YYYY-MM-DD format
      dateday = new Date().toISOString().split("T")[0];
    }
    if (
      !dateday ||
      typeof dateday !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dateday)
    ) {
      return res.status(400).json({
        message:
          "A valid date query parameter in YYYY-MM-DD format is required.",
      });
    }

    const logs = await this.eggLogRepository.findByDate(dateday);
    return res.json(logs);
  }
}
