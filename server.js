// Express server with SQLite database
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize database
const dbPath = path.join(__dirname, 'quetzal_airways.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password TEXT NOT NULL,
    membership TEXT DEFAULT 'basic',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Bookings table
  db.run(`CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    flight_code TEXT UNIQUE NOT NULL,
    last_name TEXT NOT NULL,
    origin TEXT NOT NULL,
    destination TEXT NOT NULL,
    departure_time TEXT NOT NULL,
    arrival_time TEXT NOT NULL,
    departure_date TEXT NOT NULL,
    return_date TEXT,
    seat_class TEXT NOT NULL,
    seats TEXT NOT NULL,
    passengers_adults INTEGER NOT NULL,
    passengers_children INTEGER NOT NULL,
    total_price REAL NOT NULL,
    booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Flights table
  db.run(`CREATE TABLE IF NOT EXISTS flights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flight_number TEXT UNIQUE NOT NULL,
    origin TEXT NOT NULL,
    destination TEXT NOT NULL,
    departure_time TEXT NOT NULL,
    arrival_time TEXT NOT NULL,
    duration TEXT NOT NULL,
    layover_info TEXT DEFAULT 'Vuelo directo',
    price REAL NOT NULL,
    available_seats INTEGER NOT NULL,
    status TEXT DEFAULT 'on-time'
  )`, () => {
    // Insert sample flights
    insertSampleFlights();
  });
}

// Insert sample flights
function insertSampleFlights() {
  const sampleFlights = [
    ['QA-2045', 'CDMX', 'CUN', '08:30', '10:45', '2h 15m', 'Vuelo directo', 3500, 45, 'on-time'],
    ['QA-2090', 'CDMX', 'CUN', '14:00', '16:15', '2h 15m', 'Vuelo directo', 3800, 32, 'on-time'],
    ['QA-3021', 'CDMX', 'MTY', '10:00', '11:30', '1h 30m', 'Vuelo directo', 2800, 50, 'on-time'],
    ['QA-3022', 'CDMX', 'MTY', '15:30', '17:00', '1h 30m', 'Vuelo directo', 2900, 48, 'delayed'],
    ['QA-4050', 'CDMX', 'GDL', '09:00', '10:45', '1h 45m', 'Vuelo directo', 3200, 42, 'on-time'],
    ['QA-4051', 'CDMX', 'GDL', '18:00', '19:45', '1h 45m', 'Vuelo directo', 3300, 38, 'on-time'],
    ['QA-5100', 'CUN', 'CDMX', '11:30', '13:45', '2h 15m', 'Vuelo directo', 3600, 40, 'on-time'],
    ['QA-5101', 'CUN', 'CDMX', '17:00', '19:15', '2h 15m', 'Vuelo directo', 3700, 35, 'on-time'],
    ['QA-6100', 'CDMX', 'JFK', '07:00', '14:30', '7h 30m', 'Vuelo directo', 12500, 25, 'on-time'],
    ['QA-6101', 'CDMX', 'JFK', '22:00', '05:30+1', '7h 30m', 'Vuelo directo', 12800, 30, 'on-time'],
    ['QA-7100', 'CDMX', 'CDG', '23:00', '16:00+1', '11h', 'Escala en Madrid', 15000, 20, 'on-time'],
    ['QA-7101', 'CDMX', 'LHR', '22:30', '14:30+1', '10h', 'Vuelo directo', 14800, 28, 'on-time']
  ];

  const stmt = db.prepare(`INSERT OR IGNORE INTO flights (
    flight_number, origin, destination, departure_time, arrival_time, 
    duration, layover_info, price, available_seats, status
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

  sampleFlights.forEach((flight) => {
    stmt.run(...flight);
  });

  stmt.finalize();
  console.log('Sample flights inserted successfully');
}

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;

  db.run(
    'INSERT INTO users (name, email, phone, password, membership) VALUES (?, ?, ?, ?, ?)',
    [name, email, phone, password, 'basic'],
    function(err) {
      if (err) {
        res.status(400).json({ success: false, error: err.message });
      } else {
        res.json({
          success: true,
          user: { id: this.lastID, name, email, phone, membership: 'basic' }
        });
      }
    }
  );
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  db.get(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
    (err, user) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else if (user) {
        res.json({ success: true, user });
      } else {
        res.status(401).json({ success: false, error: 'Invalid credentials' });
      }
    }
  );
});

// Bookings endpoints
app.post('/api/bookings', (req, res) => {
  const {
    userId,
    flightCode,
    lastName,
    origin,
    destination,
    departureTime,
    arrivalTime,
    departureDate,
    returnDate,
    seatClass,
    seats,
    passengersAdults,
    passengersChildren,
    totalPrice
  } = req.body;

  db.run(
    `INSERT INTO bookings (
      user_id, flight_code, last_name, origin, destination,
      departure_time, arrival_time, departure_date, return_date,
      seat_class, seats, passengers_adults, passengers_children, total_price
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      userId, flightCode, lastName, origin, destination,
      departureTime, arrivalTime, departureDate, returnDate,
      seatClass, seats, passengersAdults, passengersChildren, totalPrice
    ],
    function(err) {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, bookingId: this.lastID });
      }
    }
  );
});

app.get('/api/bookings/search', (req, res) => {
  const { flightCode, lastName } = req.query;

  db.get(
    'SELECT * FROM bookings WHERE flight_code = ? AND last_name = ?',
    [flightCode, lastName],
    (err, booking) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else if (booking) {
        res.json({ success: true, booking });
      } else {
        res.json({ success: true, booking: null });
      }
    }
  );
});

// Flights endpoints
app.get('/api/flights/search', (req, res) => {
  const { origin, destination, date } = req.query;

  db.all(
    'SELECT * FROM flights WHERE origin = ? AND destination = ? AND status = "on-time"',
    [origin, destination],
    (err, flights) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else {
        res.json({ success: true, flights });
      }
    }
  );
});

app.get('/api/flights/track', (req, res) => {
  const { flightNumber } = req.query;

  db.get(
    'SELECT * FROM flights WHERE flight_number = ?',
    [flightNumber],
    (err, flight) => {
      if (err) {
        res.status(500).json({ success: false, error: err.message });
      } else if (flight) {
        res.json({ success: true, flight });
      } else {
        res.json({ success: true, flight: null });
      }
    }
  );
});

app.listen(PORT, host, () => {
  console.log(`Server running on port ${PORT}`);
});

