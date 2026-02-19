import { Property } from "../../../domain/entities/property";
import { PropertyEntity } from "../entities/property_entity";
import { PropertyMapper } from "./property_mapper";

describe("PropertyMapper", () => {
    it("deve converter PropertyEntity em Property corretamente", () => {
        const mock: PropertyEntity = new PropertyEntity();
        mock.id = "123";
        mock.name = "Casa de Praia";
        mock.description = "Casa em Copacabana.";
        mock.maxGuests = 6;
        mock.basePricePerNight = 200.0;

        const expected: Property = new Property(
            "123",
            "Casa de Praia",
            "Casa em Copacabana.",
            6,
            200.0,
        );

        const result = PropertyMapper.toDomain(mock);

        expect(result).toBeInstanceOf(Property);
        expect(result.getId()).toBe(expected.getId());
        expect(result.getName()).toBe(expected.getName());
        expect(result.getDescription()).toBe(expected.getDescription());
        expect(result.getMaxGuests()).toBe(expected.getMaxGuests());
        expect(result.getBasePricePerNight()).toBe(
            expected.getBasePricePerNight(),
        );
    });

    it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity", () => {
        const mock1 = new PropertyEntity();
        mock1.id = "123";
        mock1.name = null as any;
        mock1.description = "Casa em Copacabana.";
        mock1.maxGuests = 6;
        mock1.basePricePerNight = 200.0;

        const mock2 = new PropertyEntity();
        mock2.id = "123";
        mock2.name = "Casa de Praia";
        mock2.description = "Casa em Copacabana.";
        mock2.basePricePerNight = 200.0;
        mock2.maxGuests = -18;

        expect(() => PropertyMapper.toDomain(mock1)).toThrowError(
            "O nome é obrigatório",
        );
        expect(() => PropertyMapper.toDomain(mock2)).toThrowError(
            "O número máximo de hóspedes deve ser maior que zero",
        );

        mock2.maxGuests = 6;
        expect(() => PropertyMapper.toDomain(mock2).validateGuestCount(20)).toThrowError(
            "Número máximo de hóspedes excedido. Máximo permitido: 6.",
        );
    });

    it("deve converter Property para PropertyEntity corretamente", () => {
        const property = new Property(
            "123",
            "Casa de Praia",
            "Casa em Copacabana.",
            6,
            200.0,
        );

        const expected = new PropertyEntity();
        expected.id = "123";
        expected.name = "Casa de Praia";
        expected.description = "Casa em Copacabana.";
        expected.maxGuests = 6;
        expected.basePricePerNight = 200.0;

        const result = PropertyMapper.toPersistence(property);

        expect(result).toEqual(expected);
    });
});
