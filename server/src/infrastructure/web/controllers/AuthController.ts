import { Request, Response } from "express";
import { IUserRepository } from "../../../application/repositories/IUserRepository";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export class AuthController {
  constructor(private userRepository: IUserRepository) {}

  async login(req: Request, res: Response): Promise<Response> {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required." });
    }

    const user = await this.userRepository.findByUsername(username);

    if (!user || !user.password) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET || "your-super-secret-key",
      { expiresIn: "7d" }
    );

    return res.json({ token });
  }
}
