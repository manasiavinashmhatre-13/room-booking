# Room Booking

A small MERN app to book meeting rooms without double booking.

## Features
- Book a room for a time slot
- Overlapping bookings for the same room are rejected
- List and cancel bookings
- Validation and error messages on client and server

## Technologies
MongoDB (Mongoose), Express, React (Vite), Node.js. Tests: node:test, Supertest, mongodb-memory-server.

## Architecture
React -> /api (Vite proxy) -> Express routes -> Mongoose model -> MongoDB

- `server/src/app.js`: Express setup (separate from `server.js` so tests can import it)
- `server/src/routes`, `models`, `middleware`, `config`
- `client/src/api.js`: all HTTP calls; `components/`: form and list

## Setup
Needs Node.js 22 or newer and a MongoDB Atlas cluster.

1. `cd server` then `npm install`
2. Copy `.env.example` to `.env` and add your connection string
3. `cd ../client` then `npm install`

## Run
- Terminal 1: `cd server` then `npm start`
- Terminal 2: `cd client` then `npm run dev`
- Open http://localhost:5173

## Test
`cd server` then `npm test` (the first run downloads a MongoDB binary).

## API
| Method | Path | Result |
|---|---|---|
| GET | /api/bookings/rooms | list of rooms |
| GET | /api/bookings | all bookings |
| POST | /api/bookings | 201, 400 (invalid), 409 (overlap) |
| DELETE | /api/bookings/:id | 204, 400, 404 |

## Known limitations
- No login: anyone can cancel any booking
- Two requests at exactly the same moment could both pass the overlap check
- Room list is fixed in code
- No pagination; past bookings stay in the list
- No frontend tests

## Screenshots
TODO

## AI development experience
TODO: mention every AI tool used.

### Code0 tasks (3 to 5, only real ones)
For each: task, prompt, what Code0 suggested, what I verified, outcome.
