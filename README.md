# Quetzal Airways Web Application

## 🚀 Quick Deploy to Heroku

[![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy)

## Installation

1. Install Node.js and npm if you haven't already

2. Install dependencies:
```bash
npm install
```

3. Create a `public` folder and move your HTML, CSS, and JS files there:
```bash
mkdir public
mv index.html public/
mv styles.css public/
mv script.js public/
mv Video public/
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The application will be available at:
- http://localhost:3000
- http://127.0.0.1:3000
- Or via your network IP address

## Database

The application uses SQLite database. The database file `quetzal_airways.db` will be created automatically on first run.

## 🚀 Deploy to Heroku

1. Create a Heroku account at https://heroku.com
2. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli
3. Run these commands:

```bash
heroku login
heroku create quetzal-airways-mx
git push heroku main
```

Your app will be available at `https://quetzal-airways-mx.herokuapp.com`

**Note:** Free Heroku tier has limitations. Consider upgrading for production use.

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register a new user
- POST `/api/auth/login` - Login user

### Bookings
- POST `/api/bookings` - Create a new booking
- GET `/api/bookings/search` - Search for a booking by flight code and last name

### Flights
- GET `/api/flights/search` - Search flights by origin and destination
- GET `/api/flights/track` - Track flight by flight number

