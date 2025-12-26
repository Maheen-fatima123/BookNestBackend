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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersSummaryController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
let UsersSummaryController = class UsersSummaryController {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async summary(userId) {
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
        ]);
        return { pendingReservations, borrowedItems, reservedItems, wishlist };
    }
};
exports.UsersSummaryController = UsersSummaryController;
__decorate([
    (0, common_1.Get)(':userId/summary'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersSummaryController.prototype, "summary", null);
exports.UsersSummaryController = UsersSummaryController = __decorate([
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersSummaryController);
//# sourceMappingURL=users.summary.controller.js.map