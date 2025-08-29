from models import db, Room

def get_all_rooms():
    return Room.query.all()

def add_room(room_number, room_type, price):
    new_room = Room(
        room_number=room_number,
        room_type=room_type,
        price=price
    )
    db.session.add(new_room)
    db.session.commit()
    return new_room
