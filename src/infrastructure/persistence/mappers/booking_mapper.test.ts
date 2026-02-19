import { Booking } from "../../../domain/entities/booking";
import { Property } from "../../../domain/entities/property";
import { User } from "../../../domain/entities/user";
import { DateRange } from "../../../domain/value_objects/date_range";
import { BookingEntity } from "../entities/booking_entity";
import { PropertyEntity } from "../entities/property_entity";
import { UserEntity } from "../entities/user_entity";
import { BookingMapper } from "./booking_mapper";

describe("BookingMapper", () => {
    it("deve converter BookingEntity em Booking corretamente", () => {
        const propertyMock: PropertyEntity = new PropertyEntity();
        propertyMock.id = "123";
        propertyMock.name = "Casa de Praia";
        propertyMock.description = "Casa em Copacabana.";
        propertyMock.maxGuests = 6;
        propertyMock.basePricePerNight = 200.0;

        const userMock: UserEntity = new UserEntity();
        userMock.id = "789";
        userMock.name = "João Silva";

        const mock: BookingEntity = new BookingEntity();
        mock.id = "123";
        mock.property = propertyMock;
        mock.guest = userMock;
        mock.startDate = new Date("2024-06-01");
        mock.endDate = new Date("2024-07-01");
        mock.guestCount = 4;

        const expectedProperty = new Property(
            "123",
            "Casa de Praia",
            "Casa em Copacabana.",
            6,
            200.0,
        );

        const expectedUser = new User("789", "João Silva");

        const expected = new Booking(
            "123",
            expectedProperty,
            expectedUser,
            new DateRange(new Date("2024-06-01"), new Date("2024-07-01")),
            4,
        );
        const result = BookingMapper.toDomain(mock);

        expect(result).toBeInstanceOf(Booking);
        expect(result.getId()).toBe(expected.getId());
        expect(result.getProperty().getId()).toBe(
            expected.getProperty().getId(),
        );
        expect(result.getGuest().getId()).toBe(expected.getGuest().getId());
        expect(result.getDateRange().getStartDate()).toEqual(
            expected.getDateRange().getStartDate(),
        );
        expect(result.getDateRange().getEndDate()).toEqual(
            expected.getDateRange().getEndDate(),
        );
        expect(result.getGuestCount()).toBe(expected.getGuestCount());
    });

    describe("deve lançar erro de validação ao faltar campos obrigatórios no BookingEntity", () => {
        it("O número de hóspedes deve ser maior que zero.", () => {
            const propertyEntityMock: PropertyEntity = new PropertyEntity();
            propertyEntityMock.id = "123";
            propertyEntityMock.name = "Casa de Praia";
            propertyEntityMock.description = "Casa em Copacabana.";
            propertyEntityMock.maxGuests = 6;
            propertyEntityMock.basePricePerNight = 200.0;

            const userEntityMock: UserEntity = new UserEntity();
            userEntityMock.id = "789";
            userEntityMock.name = "João Silva";

            const bookingMock1: BookingEntity = new BookingEntity();
            bookingMock1.id = "123";
            bookingMock1.property = propertyEntityMock;
            bookingMock1.guest = userEntityMock;
            bookingMock1.startDate = new Date("2024-06-01");
            bookingMock1.endDate = new Date("2024-07-01");
            bookingMock1.guestCount = -4;

            expect(() => BookingMapper.toDomain(bookingMock1)).toThrow(
                "O número de hóspedes deve ser maior que zero.",
            );
        });

        it("A reserva já está cancelada.", () => {
            const bookingMock1 = new Booking(
                "123",
                new Property(
                    "123",
                    "Casa de Praia",
                    "Casa em Copacabana.",
                    6,
                    200.0,
                ),
                new User("789", "João Silva"),
                new DateRange(new Date("2024-06-01"), new Date("2024-07-01")),
                4,
            );

            bookingMock1.cancel(new Date("2024-06-01"));

            expect(() => bookingMock1.cancel(new Date("2024-06-01"))).toThrow(
                "A reserva já está cancelada.",
            );
        });

        it("A propriedade não está disponível para o período selecionado.", () => {
            const propertyMock: Property = new Property(
                "123",
                "Casa de Praia",
                "Casa em Copacabana.",
                6,
                200.0,
            );

            const bookingMOck1 = new Booking(
                "123",
                propertyMock,
                new User("789", "João Silva"),
                new DateRange(new Date("2024-06-01"), new Date("2024-07-01")),
                4,
            );

            propertyMock.addBooking(bookingMOck1);

            expect(
                () =>
                    new Booking(
                        "124",
                        propertyMock,
                        new User("790", "Maria Oliveira"),
                        new DateRange(
                            new Date("2024-06-15"),
                            new Date("2024-07-15"),
                        ),
                        2,
                    ),
            ).toThrow(
                "A propriedade não está disponível para o período selecionado.",
            );
        });
    });

    it("deve converter Booking para BookingEntity corretamente", () => {
        const booking = new Booking(
            "123",
            new Property(
                "123",
                "Casa de Praia",
                "Casa em Copacabana.",
                6,
                200.0,
            ),
            new User("789", "João Silva"),
            new DateRange(new Date("2024-06-01"), new Date("2024-07-01")),
            4,
        );

        const expectedBooking = new BookingEntity();
        expectedBooking.id = "123";
        expectedBooking.startDate = new Date("2024-06-01");
        expectedBooking.endDate = new Date("2024-07-01");
        expectedBooking.guestCount = 4;
        expectedBooking.status = "CONFIRMED";

        const expectedProperty = new PropertyEntity();
        expectedProperty.id = "123";
        expectedProperty.name = "Casa de Praia";
        expectedProperty.description = "Casa em Copacabana.";
        expectedProperty.maxGuests = 6;
        expectedProperty.basePricePerNight = 200.0;

        const expectedUser = new UserEntity();
        expectedUser.id = "789";
        expectedUser.name = "João Silva";

        expectedBooking.property = expectedProperty;
        expectedBooking.totalPrice = 5400;
        expectedBooking.guest = expectedUser;

        expect(BookingMapper.toPersistence(booking)).toEqual(expectedBooking);
    });
});
