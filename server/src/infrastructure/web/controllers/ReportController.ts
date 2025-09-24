import { Request, Response } from "express";
import { ReportService } from "../../../application/services/ReportService";

const summarizeService = new ReportService(process.env.GEMINI_API_KEY!);

export class ReportController {
  static async summarizeExpenses(req: Request, res: Response) {
    try {
      const result = await summarizeService.summarizeExpenses(req.body);
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
}
