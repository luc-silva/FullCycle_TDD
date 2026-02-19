import { Request, Response } from "express";
import { PropertyService } from "../../application/services/property_service";
import { CreatePropertyDTO } from "../../application/dtos/create_property_dto";

export class PropertyController {
    private propertyService: PropertyService;

    constructor(propertyService: PropertyService) {
        this.propertyService = propertyService;
    }

    async createProperty(req: Request, res: Response): Promise<Response> {
        try {
            const dto: CreatePropertyDTO = {
                name: req.body.name,
                description: req.body.description,
                location: req.body.location,
                maxGuests: req.body.maxGuests,
                basePricePerNight: req.body.basePricePerNight,
            };

            if(!dto.name) {
                return res.status(400).json({ message: "O nome da propriedade é obrigatório." });
            }

            if(!dto.maxGuests || dto.maxGuests <= 0) {
                return res.status(400).json({ message: "A capacidade máxima deve ser maior que zero." });
            }

            if(!dto.basePricePerNight || dto.basePricePerNight <= 0) {
                return res.status(400).json({ message: "O preço base por noite é obrigatório." });
            }

            const property = await this.propertyService.createProperty(dto);


            return res.status(201).json({
                message: "Propriedade criada com sucesso",
                property: {
                    id: property.getId(),
                    name: property.getName(),
                    description: property.getDescription(),
                    maxGuests: property.getMaxGuests(),
                    basePricePerNight: property.getBasePricePerNight(),
                },
            });
        } catch (error: any) {
            return res.status(400).json({
                message: error.message || "An unexpected error occurred",
            });
        }
    }
}
