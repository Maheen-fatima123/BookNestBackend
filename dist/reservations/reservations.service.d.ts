import { PrismaService } from '../prisma.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
export declare class ReservationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    pickup(reservationId: string): Promise<({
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
    extend(reservationId: string, bookId: string): Promise<{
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
    cancel(reservationId: string): Promise<{
        success: boolean;
    }>;
}
