import { WishlistService } from './wishlist.service';
export declare class WishlistController {
    private readonly wishlistService;
    constructor(wishlistService: WishlistService);
    list(userId: string): import(".prisma/client").Prisma.PrismaPromise<({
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
    })[]>;
    add(body: {
        userId: string;
        bookId: string;
    }): import(".prisma/client").Prisma.Prisma__WishlistClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(userId: string, bookId: string): import(".prisma/client").Prisma.Prisma__WishlistClient<{
        id: string;
        createdAt: Date;
        bookId: string;
        userId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
