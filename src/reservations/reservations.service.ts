import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { CreateReservationDto } from './dto/create-reservation.dto'

@Injectable()
export class ReservationsService {
  constructor(private readonly prisma: PrismaService) {}

  findForUser(userId: string) {
    return this.prisma.reservation.findMany({
      where: { userId },
      include: { items: { include: { book: true } }, user: true },
      orderBy: { createdAt: 'desc' },
    })
  }

  async create(dto: CreateReservationDto) {
    return this.prisma.$transaction(async (tx) => {
      const totalsByBook = dto.items.reduce<Record<string, number>>((acc, item) => {
        acc[item.bookId] = (acc[item.bookId] || 0) + (item.quantity || 1)
        return acc
      }, {})

      const requestedBookIds = Object.keys(totalsByBook)
      const books = await tx.book.findMany({ where: { id: { in: requestedBookIds } } })
      if (books.length !== requestedBookIds.length) throw new NotFoundException('One or more books not found')

      for (const book of books) {
        const requested = totalsByBook[book.id]
        if (book.copies < requested) {
          throw new BadRequestException(`Not enough copies of "${book.title}". Available: ${book.copies}, requested: ${requested}`)
        }
      }

      // Create reservation + items
      const reservation = await tx.reservation.create({
        data: {
          userId: dto.userId,
          status: 'pending',
          items: {
            create: dto.items.map((item) => {
              const pickup = new Date(item.pickupDate)
              const due = new Date(pickup)
              due.setDate(due.getDate() + Number(item.duration))
              return {
                bookId: item.bookId,
                quantity: item.quantity || 1,
                pickupDate: pickup,
                duration: Number(item.duration),
                dueDate: due,
                status: 'reserved',
              }
            }),
          },
        },
        include: { items: { include: { book: true } }, user: true },
      })

      // Decrement book copies for each item
      for (const it of reservation.items) {
        const book = books.find((b) => b.id === it.bookId)
        const remaining = book ? Math.max(0, book.copies - it.quantity) : undefined
        await tx.book.update({
          where: { id: it.bookId },
          data: {
            copies: remaining ?? undefined,
            availability: remaining !== undefined ? (remaining > 0 ? 'Available' : 'Reserved') : undefined,
          },
        })
      }
      return reservation
    })
  }

  async pickup(reservationId: string) {
    const resv = await this.prisma.reservation.findUnique({ where: { id: reservationId } })
    if (!resv) throw new NotFoundException('Reservation not found')
    if (resv.status !== 'pending') throw new BadRequestException('Reservation already processed')

    return this.prisma.$transaction(async (tx) => {
      await tx.reservation.update({
        where: { id: reservationId },
        data: { status: 'picked_up', pickedAt: new Date() },
      })
      await tx.reservationItem.updateMany({
        where: { reservationId },
        data: { status: 'borrowed' },
      })
      const items = await tx.reservationItem.findMany({ where: { reservationId } })
      for (const it of items) {
        await tx.book.update({
          where: { id: it.bookId },
          data: { availability: 'Borrowed' },
        })
      }
      return tx.reservation.findUnique({
        where: { id: reservationId },
        include: { items: { include: { book: true } }, user: true },
      })
    })
  }

  async extend(reservationId: string, bookId: string) {
    const item = await this.prisma.reservationItem.findFirst({ where: { reservationId, bookId } })
    if (!item) throw new NotFoundException('Item not found in reservation')
    if (item.status !== 'borrowed') throw new BadRequestException('Item not borrowed')
    if (item.extended) throw new BadRequestException('Already extended')

    const newDue = new Date(item.dueDate)
    newDue.setDate(newDue.getDate() + 7)
    return this.prisma.reservationItem.update({
      where: { id: item.id },
      data: { dueDate: newDue, extended: true },
    })
  }

  async cancel(reservationId: string) {
    const resv = await this.prisma.reservation.findUnique({
      where: { id: reservationId },
      include: { items: true },
    })
    if (!resv) throw new NotFoundException('Reservation not found')
    if (resv.status !== 'pending') throw new BadRequestException('Only pending reservations can be cancelled')

    await this.prisma.$transaction(async (tx) => {
      for (const it of resv.items) {
        await tx.book.update({ where: { id: it.bookId }, data: { copies: { increment: it.quantity }, availability: 'Available' } })
      }
      await tx.reservation.delete({ where: { id: reservationId } })
    })
    return { success: true }
  }
}
