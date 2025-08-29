import { Injectable } from '@angular/core';
import { Room } from '../models/room';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private rooms: Room[] = [];

   private defaultImages: { [key: string]: string } = {
    single: 'assets/images/single.jpg',
    double: 'assets/images/double.jpg',
    deluxe: 'assets/images/delux.jpg',
    Ac: 'assets/images/ac.jpg',
    NonAC: 'assets/images/nonac.jpg'
  };

  constructor() {
    let savedRooms = localStorage.getItem("rooms");
    this.rooms = savedRooms ? JSON.parse(savedRooms) : [];
  }

  getRooms(): Room[] {
    return this.rooms;
  }

  getRoom(id: string): Room | undefined {
    return this.rooms.find(room => room.id === id);
  }

  addRoom(room: Room): void {
    room.id = Date.now().toString();

     if (!room.imageUrl || room.imageUrl.trim() === '') {
    room.imageUrl = this.defaultImages[room.roomType];
    }
    this.rooms.push(room);
    localStorage.setItem("rooms", JSON.stringify(this.rooms));
  }

  deleteRoom(id: string): void {
    let index = this.rooms.findIndex(room => room.id === id);
    if (index > -1) {
      this.rooms.splice(index, 1);
      localStorage.setItem("rooms", JSON.stringify(this.rooms));
    }
  }

  updateRoom(id: string, updatedRoom: Room): void {
    let index = this.rooms.findIndex(room => room.id === id);
    if (index > -1) {
      this.rooms[index] = updatedRoom;
      localStorage.setItem("rooms", JSON.stringify(this.rooms));
    }
  }

  // 🔍 Search rooms by type, number, or description
  searchRooms(query: string): Room[] {
    query = query.toLowerCase();
    return this.rooms.filter(room =>
      room.roomType.toLowerCase().includes(query) ||
      room.roomNumber.toString().includes(query) ||
      room.description.toLowerCase().includes(query)
    );
  }
}
