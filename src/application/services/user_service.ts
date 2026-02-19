import { User } from "../../domain/entities/user";
import { UserRepository } from "../../domain/repositories/user_repository";

export class UserService {
    constructor(private readonly userRepository: UserRepository) {}
    async findUserById(id: string): Promise<User | null> {
        return this.userRepository.findById(id);
    }

    async createUser(id: string, name: string): Promise<User> {
        const user = new User(id, name);
        await this.userRepository.save(user);
        return user;
    }
}
