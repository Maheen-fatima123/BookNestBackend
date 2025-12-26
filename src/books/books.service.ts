import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(search?: string) {
    return this.prisma.book.findMany({
      where: search
        ? {
            OR: [
              { title: { contains: search, mode: 'insensitive' } },
              { author: { contains: search, mode: 'insensitive' } },
              { genre: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { title: 'asc' },
      include: { reviews: true },
    })
  }

  async findOne(id: string) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { reviews: true },
    })
    if (!book) {
      throw new NotFoundException('Book not found')
    }
    return book
  }
}
