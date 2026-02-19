import { BookingEntity } from "../../infrastructure/persistence/entities/booking_entity";

export interface CreatePropertyDTO {
    name: string;
    description: string;
    location: string;
    maxGuests: number;
    basePricePerNight: number;
}