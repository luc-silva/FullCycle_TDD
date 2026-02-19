import { Request, Response } from "express";
import { UserService } from "../../application/services/user_service";

export class UserController {
    private userService: UserService;

    constructor(userService: UserService) {
        this.userService = userService;
    }

    async createUser(req: Request, res: Response): Promise<Response> {
        try {
            const { name, id } = req.body;

            if (!name || name.trim() === "") {
                return res
                    .status(400)
                    .json({ message: "O campo nome é obrigatório." });
            }

            const user = await this.userService.createUser(id, name);

            return res.status(201).json({
                message: "Usuário criado com sucesso.",
                user: { name: user.getName(), id: user.getId() },
            });
        } catch (error: any) {
            return res
                .status(400)
                .json({ message: error.message || "Erro ao criar usuário." });
        }
    }
}
