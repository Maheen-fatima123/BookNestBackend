import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { CreateReviewDto } from './dto/create-review.dto'

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  listForBook(bookId: string) {
    return this.prisma.review.findMany({
      where: { bookId },
      orderBy: { createdAt: 'desc' },
    })
  }

  async create(dto: CreateReviewDto) {
    const book = await this.prisma.book.findUnique({ where: { id: dto.bookId } })
    if (!book) throw new NotFoundException('Book not found')
    return this.prisma.review.create({ data: { bookId: dto.bookId, rating: dto.rating, comment: dto.comment, user: 'demo-user-1' } })
  }
}
