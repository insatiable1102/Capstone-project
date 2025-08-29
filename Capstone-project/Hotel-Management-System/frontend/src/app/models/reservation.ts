export interface Reservation {
    id: string,
    checkInDate: Date,
    checkOutDate: Date,
    guestName: string,
    guestEmail: string,
    roomNumber: number,
    roomType: 'single' | 'double' | 'deluxe' | 'Ac' | 'Non AC'
}
