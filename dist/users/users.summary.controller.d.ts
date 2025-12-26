import { PrismaService } from '../prisma.service';
export declare class UsersSummaryController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    summary(userId: string): Promise<{
        pendingReservations: ({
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
        })[];
        borrowedItems: ({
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
            reservation: {
                id: string;
                createdAt: Date;
                userId: string;
                status: string;
                pickedAt: Date | null;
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
        reservedItems: ({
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
            reservation: {
                id: string;
                createdAt: Date;
                userId: string;
                status: string;
                pickedAt: Date | null;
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
        wishlist: ({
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
            createdAt: Date;
            bookId: string;
            userId: string;
        })[];
    }>;
}
