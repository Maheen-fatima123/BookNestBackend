export declare class AppController {
    getRoot(): {
        message: string;
        version: string;
        endpoints: {
            books: string;
            reviews: string;
            reservations: string;
            wishlist: string;
            users: string;
        };
    };
    health(): {
        status: string;
        timestamp: string;
    };
}
