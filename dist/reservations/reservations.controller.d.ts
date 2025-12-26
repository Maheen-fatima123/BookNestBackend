import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    findForUser(userId: string): import(".prisma/client").Prisma.PrismaPromise<({
        items: ({
            book: {
                id: string;
                title: string;
                author: string;
                genre: string;
                copies: number;
                availability: string;
                rating: number;
                cover: string;
                isbn: string;
                publisher: string;
                year: number;
                pages: number;
                description: string;
            };
        } & {
            id: string;
            bookId: string;
            status: string;
            quantity: number;
            pickupDate: Date;
            dueDate: Date;
            duration: number;
            extended: boolean;
            reservationId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
        pickedAt: Date | null;
    })[]>;
    create(dto: CreateReservationDto): Promise<{
        items: {
            id: string;
            bookId: string;
            status: string;
            quantity: number;
            pickupDate: Date;
            dueDate: Date;
            duration: number;
            extended: boolean;
            reservationId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
        pickedAt: Date | null;
    }>;
    pickup(id: string): Promise<({
        items: {
            id: string;
            bookId: string;
            status: string;
            quantity: number;
            pickupDate: Date;
            dueDate: Date;
            duration: number;
            extended: boolean;
            reservationId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        status: string;
        pickedAt: Date | null;
    }) | null>;
    extend(id: string, bookId: string): Promise<{
        id: string;
        bookId: string;
        status: string;
        quantity: number;
        pickupDate: Date;
        dueDate: Date;
        duration: number;
        extended: boolean;
        reservationId: string;
    }>;
    cancel(id: string): Promise<{
        success: boolean;
    }>;
}
