export interface Room {
  id: string;
  roomNumber: number;
  roomType: 'single' | 'double' | 'deluxe' | 'Ac' | 'Non AC';
  price: number;
  imageUrl: string;   // new: catalog image for room
  description: string; // new: short description
}
