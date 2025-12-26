import { Controller, Get, Param } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Controller('users')
export class UsersSummaryController {
  constructor(private readonly prisma: PrismaService) {}

  @Get(':userId/summary')
  async summary(@Param('userId') userId: string) {
    const [pendingReservations, borrowedItems, reservedItems, wishlist] = await Promise.all([
      this.prisma.reservation.findMany({
        where: { userId, status: 'pending' },
        include: { items: { include: { book: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.reservationItem.findMany({
        where: { reservation: { userId }, status: 'borrowed' },
        include: { book: true, reservation: true },
        orderBy: { pickupDate: 'desc' },
      }),
      this.prisma.reservationItem.findMany({
        where: { reservation: { userId, status: 'pending' }, status: 'reserved' },
        include: { book: true, reservation: true },
        orderBy: { pickupDate: 'asc' },
      }),
      this.prisma.wishlist.findMany({ where: { userId }, include: { book: true }, orderBy: { createdAt: 'desc' } }),
    ])
    return { pendingReservations, borrowedItems, reservedItems, wishlist }
  }
}
