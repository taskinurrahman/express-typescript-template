import { Request, Response, NextFunction } from "express";
import AppDataSource from "../config/database.config.ts";
import { User } from "../database/entities/user.entity.ts";
import { Repository } from "typeorm";

class UserController {
    private userRepository: Repository<User> = AppDataSource.getRepository(User);

    public getAllUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const users = await this.userRepository.find();
            res.status(200).json(users);
        } catch (e) {
            next(e);
        }
    };
}

export default new UserController();
