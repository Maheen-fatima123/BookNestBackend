import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class WishlistService {
  constructor(private readonly prisma: PrismaService) {}

  list(userId: string) {
    return this.prisma.wishlist.findMany({
      where: { userId },
      include: { book: true },
      orderBy: { createdAt: 'desc' },
    })
  }

  add(userId: string, bookId: string) {
    return this.prisma.wishlist.upsert({
      where: { userId_bookId: { userId, bookId } },
      update: {},
      create: { userId, bookId },
      include: { book: true },
    })
  }

  remove(userId: string, bookId: string) {
    return this.prisma.wishlist.delete({ where: { userId_bookId: { userId, bookId } } })
  }
}
