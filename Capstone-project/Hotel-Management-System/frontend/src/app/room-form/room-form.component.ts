import { Component } from '@angular/core';
import { Room } from '../models/room';
import { RoomService } from '../room/room.service';

@Component({
  selector: 'app-room-form',
  templateUrl: './room-form.component.html',
  styleUrls: ['./room-form.component.css']
})
export class RoomFormComponent {
  room: Room = {
    id: '',
    roomNumber: 0,
    roomType: 'single',
    price: 0,
    description: '',
    imageUrl: ''
  };

  dropdownOpen = false;
  selectedImage = '';

  roomTypes = [
    { name: 'Single', image: 'assets/images/single.jpg' },
    { name: 'Double', image: 'assets/images/double.jpg' },
    { name: 'Deluxe', image: 'assets/images/delux.jpg' },
    { name: 'Ac', image: 'assets/images/ac.jpg' },
    { name: 'NonAC', image: 'assets/images/nonac.jpg' }
  ];

  constructor(private roomService: RoomService) {}

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selectRoomType(type: any) {
    this.room.roomType = type.name;
    this.selectedImage = type.image;
    this.room.imageUrl = type.image;
    this.dropdownOpen = false;
  }

  addRoom() {
    this.roomService.addRoom(this.room);
    this.room = { id: '', roomNumber: 0, roomType: 'single', price: 0, description: '', imageUrl: '' };
    this.selectedImage = '';
  }
}



