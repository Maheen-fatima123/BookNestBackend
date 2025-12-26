declare class ReservationItemDto {
    bookId: string;
    quantity: number;
    pickupDate: string;
    duration: number;
}
export declare class CreateReservationDto {
    userId: string;
    items: ReservationItemDto[];
}
export {};
