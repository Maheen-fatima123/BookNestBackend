import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getOrCreateDemo(): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        email: string;
        membershipId: string;
    }>;
}
