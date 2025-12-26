import { PrismaService } from '../prisma.service';
export declare class BooksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): import(".prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(id: string): Promise<{
        reviews: {
            id: string;
            rating: number;
            user: string;
            comment: string;
            createdAt: Date;
            bookId: string;
        }[];
    } & {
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
    }>;
}
