import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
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
