from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

# File paths
RESERVATIONS_FILE = 'reservations.json'
ROOMS_FILE = 'rooms.json'

# Helper functions
def load_data(file_path):
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            return json.load(f)
    return []

def save_data(file_path, data):
    with open(file_path, 'w') as f:
        json.dump(data, f, indent=2)

# ---------------- RESERVATIONS ---------------- #
@app.route('/reservations', methods=['GET'])
def get_reservations():
    return jsonify(load_data(RESERVATIONS_FILE))

@app.route('/reservations/<string:id>', methods=['GET'])
def get_reservation(id):
    reservations = load_data(RESERVATIONS_FILE)
    reservation = next((r for r in reservations if r['id'] == id), None)
    return jsonify(reservation) if reservation else ('Not found', 404)

@app.route('/reservation', methods=['POST'])
def add_reservation():
    reservations = load_data(RESERVATIONS_FILE)
    reservation = request.json
    reservations.append(reservation)
    save_data(RESERVATIONS_FILE, reservations)
    return jsonify(reservation), 201

@app.route('/reservation/<string:id>', methods=['PUT'])
def update_reservation(id):
    reservations = load_data(RESERVATIONS_FILE)
    updated_res = request.json
    for i, r in enumerate(reservations):
        if r['id'] == id:
            reservations[i] = updated_res
            save_data(RESERVATIONS_FILE, reservations)
            return jsonify(updated_res)
    return ('Not found', 404)

@app.route('/reservation/<string:id>', methods=['DELETE'])
def delete_reservation(id):
    reservations = load_data(RESERVATIONS_FILE)
    reservations = [r for r in reservations if r['id'] != id]
    save_data(RESERVATIONS_FILE, reservations)
    return ('', 204)


# ---------------- ROOMS ---------------- #
@app.route('/room', methods=['GET'])
def get_rooms():
    return jsonify(load_data(ROOMS_FILE))

@app.route('/room/<string:id>', methods=['GET'])
def get_room(id):
    rooms = load_data(ROOMS_FILE)
    room = next((r for r in rooms if r['id'] == id), None)
    return jsonify(room) if room else ('Not found', 404)

@app.route('/room', methods=['POST'])
def add_room():
    rooms = load_data(ROOMS_FILE)
    room = request.json
    rooms.append(room)
    save_data(ROOMS_FILE, rooms)
    return jsonify(room), 201

@app.route('/room/<string:id>', methods=['PUT'])
def update_room(id):
    rooms = load_data(ROOMS_FILE)
    updated_room = request.json
    for i, r in enumerate(rooms):
        if r['id'] == id:
            rooms[i] = updated_room
            save_data(ROOMS_FILE, rooms)
            return jsonify(updated_room)
    return ('Not found', 404)

@app.route('/room/<string:id>', methods=['DELETE'])
def delete_room(id):
    rooms = load_data(ROOMS_FILE)
    rooms = [r for r in rooms if r['id'] != id]
    save_data(ROOMS_FILE, rooms)
    return ('', 204)

# ---------------- SEARCH ROOMS ---------------- #
@app.route('/room/search/<string:query>', methods=['GET'])
def search_rooms(query):
    rooms = load_data(ROOMS_FILE)
    query = query.lower()
    filtered = [r for r in rooms if query in r['roomType'].lower() 
                or query in str(r['roomNumber'])
                or query in r.get('description','').lower()]
    return jsonify(filtered)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
