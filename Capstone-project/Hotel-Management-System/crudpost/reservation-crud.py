from models import db, Reservation

def create_reservation(guest_name, room_id, check_in, check_out):
    new_reservation = Reservation(
        guest_name=guest_name,
        room_id=room_id,
        check_in=check_in,
        check_out=check_out
    )
    db.session.add(new_reservation)
    db.session.commit()
    return new_reservation

def get_all_reservations():
    return Reservation.query.all()

def update_reservation(reservation_id, data):
    reservation = Reservation.query.get(reservation_id)
    if reservation:
        reservation.guest_name = data.get("guest_name", reservation.guest_name)
        reservation.check_in = data.get("check_in", reservation.check_in)
        reservation.check_out = data.get("check_out", reservation.check_out)
        db.session.commit()
    return reservation

def delete_reservation(reservation_id):
    reservation = Reservation.query.get(reservation_id)
    if reservation:
        db.session.delete(reservation)
        db.session.commit()
    return reservation
