// services/user.service.ts
import { Repository } from "typeorm";
import { User } from "../database/entities/user.entity.ts";

export class UserService {
    constructor(private readonly userRepository: Repository<User>) {}

    async getAllUsers() {
        return this.userRepository.find();
    }
}
