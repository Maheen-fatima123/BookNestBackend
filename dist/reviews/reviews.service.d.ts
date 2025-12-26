import { PrismaService } from '../prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    listForBook(bookId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        user: string;
        rating: number;
        comment: string;
        createdAt: Date;
        bookId: string;
    }[]>;
    create(dto: CreateReviewDto): Promise<{
        id: string;
        user: string;
        rating: number;
        comment: string;
        createdAt: Date;
        bookId: string;
    }>;
}
