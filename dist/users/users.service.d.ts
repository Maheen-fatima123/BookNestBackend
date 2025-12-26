import { PrismaService } from '../prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getOrCreateDemo(): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        email: string;
        membershipId: string;
    }>;
}
