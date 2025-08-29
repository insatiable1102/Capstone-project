import { Component, OnInit } from '@angular/core';
import { RoomService } from '../room/room.service';
import { Room } from '../models/room';

@Component({
  selector: 'app-room-list',
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.css']
})
export class RoomListComponent implements OnInit {

  rooms: Room[] = [];
  searchQuery: string = '';

  constructor(private roomService: RoomService) {}

  ngOnInit(): void {
    this.rooms = this.roomService.getRooms();
  }

  searchRooms(): void {
    if (this.searchQuery.trim() === '') {
      this.rooms = this.roomService.getRooms();
    } else {
      this.rooms = this.roomService.searchRooms(this.searchQuery);
    }
  }

  deleteRoom(id: string): void {
    this.roomService.deleteRoom(id);
    this.rooms = this.roomService.getRooms(); // refresh list
  }
}
