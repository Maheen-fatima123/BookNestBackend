"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let ReservationsService = class ReservationsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findForUser(userId) {
        return this.prisma.reservation.findMany({
            where: { userId },
            include: { items: { include: { book: true } } },
            orderBy: { createdAt: 'desc' },
        });
    }
    async create(dto) {
        return this.prisma.$transaction(async (tx) => {
            const reservation = await tx.reservation.create({
                data: {
                    userId: dto.userId,
                    status: 'pending',
                    items: {
                        create: dto.items.map((item) => {
                            const pickup = new Date(item.pickupDate);
                            const due = new Date(pickup);
                            due.setDate(due.getDate() + Number(item.duration));
                            return {
                                bookId: item.bookId,
                                quantity: item.quantity || 1,
                                pickupDate: pickup,
                                duration: Number(item.duration),
                                dueDate: due,
                                status: 'reserved',
                            };
                        }),
                    },
                },
                include: { items: true },
            });
            for (const it of reservation.items) {
                await tx.book.update({
                    where: { id: it.bookId },
                    data: { copies: { decrement: it.quantity } },
                });
            }
            return reservation;
        });
    }
    async pickup(reservationId) {
        const resv = await this.prisma.reservation.findUnique({ where: { id: reservationId } });
        if (!resv)
            throw new common_1.NotFoundException('Reservation not found');
        if (resv.status !== 'pending')
            throw new common_1.BadRequestException('Reservation already processed');
        return this.prisma.$transaction(async (tx) => {
            await tx.reservation.update({
                where: { id: reservationId },
                data: { status: 'picked_up', pickedAt: new Date() },
            });
            await tx.reservationItem.updateMany({
                where: { reservationId },
                data: { status: 'borrowed' },
            });
            return tx.reservation.findUnique({
                where: { id: reservationId },
                include: { items: true },
            });
        });
    }
    async extend(reservationId, bookId) {
        const item = await this.prisma.reservationItem.findFirst({ where: { reservationId, bookId } });
        if (!item)
            throw new common_1.NotFoundException('Item not found in reservation');
        if (item.status !== 'borrowed')
            throw new common_1.BadRequestException('Item not borrowed');
        if (item.extended)
            throw new common_1.BadRequestException('Already extended');
        const newDue = new Date(item.dueDate);
        newDue.setDate(newDue.getDate() + 7);
        return this.prisma.reservationItem.update({
            where: { id: item.id },
            data: { dueDate: newDue, extended: true },
        });
    }
    async cancel(reservationId) {
        const resv = await this.prisma.reservation.findUnique({
            where: { id: reservationId },
            include: { items: true },
        });
        if (!resv)
            throw new common_1.NotFoundException('Reservation not found');
        if (resv.status !== 'pending')
            throw new common_1.BadRequestException('Only pending reservations can be cancelled');
        await this.prisma.$transaction(async (tx) => {
            for (const it of resv.items) {
                await tx.book.update({ where: { id: it.bookId }, data: { copies: { increment: it.quantity } } });
            }
            await tx.reservation.delete({ where: { id: reservationId } });
        });
        return { success: true };
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map