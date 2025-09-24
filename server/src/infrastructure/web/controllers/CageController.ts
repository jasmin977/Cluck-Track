import { Request, Response } from "express";
import { ICageRepository } from "../../../application/repositories/ICageRepository";
import { IEggLogRepository } from "../../../application/repositories/IEggLogRepository";

export class CageController {
  constructor(
    private cageRepository: ICageRepository,
    private eggLogRepository: IEggLogRepository
  ) {}

  async createCage(req: Request, res: Response): Promise<Response> {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required." });
    }
    const newCage = await this.cageRepository.create({ name });
    return res.status(201).json(newCage);
  }

  async getAllCages(req: Request, res: Response): Promise<Response> {
    const cages = await this.cageRepository.findAll();
    return res.json(cages);
  }

  async updateCage(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required." });
    }
    const updatedCage = await this.cageRepository.update(Number(id), { name });
    if (!updatedCage) {
      return res.status(404).json({ message: "Cage not found." });
    }
    return res.json(updatedCage);
  }

  async deleteCage(req: Request, res: Response): Promise<Response> {
    const { id } = req.params;
    const success = await this.cageRepository.delete(Number(id));
    if (!success) {
      return res.status(404).json({ message: "Cage not found." });
    }
    const deleted = await this.eggLogRepository.deleteLogsByCageId(Number(id));
    if (!deleted) {
      return res
        .status(500)
        .json({ message: "Failed to delete associated egg logs." });
    }
    return res.status(204).send();
  }
}
