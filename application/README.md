# Cyberwing Banking

A full-stack mini banking web application built with **React (Vite) + Tailwind CSS** on the frontend and **Node.js + Express + PostgreSQL** (raw SQL via `pg`, no ORM) on the backend. Users can register, log in, view their balance, transfer money to other users, and view transaction history.

## Tech Stack

| Layer     | Technology |
|-----------|------------|
| Frontend  | React.js (Vite), Tailwind CSS, React Router, Axios |
| Backend   | Node.js, Express.js (MVC architecture), JWT, bcryptjs |
| Database  | PostgreSQL (raw SQL, `pg` driver) |

## Project Structure

```
cyberwing-banking/
├── backend/
│   ├── config/          # DB pool config
│   ├── controllers/     # Route handlers (auth, user, transaction)
│   ├── middleware/      # JWT auth, validation, error handling
│   ├── models/          # Raw SQL query functions
│   ├── routes/          # Express routers
│   ├── schema.sql       # Database schema
│   ├── seed.sql         # Sample seed data
│   ├── server.js        # App entry point
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, PrivateRoute, Loader
│   │   ├── pages/       # Landing, Login, Register, Dashboard, Transfer, TransactionHistory
│   │   ├── services/    # api.js (axios instance), authService.js
│   │   ├── context/     # AuthContext (global auth state)
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── .env.example
└── README.md
```

## Features

- User registration & login with JWT authentication
- Passwords hashed with bcrypt
- Landing page + dashboard: name, current balance, total transaction count
- Transfer money to another user by email (atomic DB transaction, row locking to prevent race conditions)
- Transaction history (sent & received)
- Logout
- Responsive, modern UI with Tailwind CSS

## API Endpoints

| Method | Endpoint                    | Description                  | Auth |
|--------|------------------------------|-------------------------------|------|
| POST   | `/api/auth/register`         | Register a new user           | No   |
| POST   | `/api/auth/login`             | Login and receive a JWT       | No   |
| GET    | `/api/users/profile`          | Get logged-in user's profile  | Yes  |
| GET    | `/api/users/balance`          | Get logged-in user's balance  | Yes  |
| POST   | `/api/transactions/transfer`  | Transfer money to another user| Yes  |
| GET    | `/api/transactions`           | Get transaction history       | Yes  |

Send the JWT as `Authorization: Bearer <token>` for protected routes.

---

## Setup & Run (plain Node.js + PostgreSQL, no containers)

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ running locally
- npm

### 1. Create the database

```bash
sudo -u postgres psql -c "CREATE DATABASE cyberwing_banking;"
```

### 2. Load the schema (and optional sample data)

```bash
cd backend
psql -U postgres -d cyberwing_banking -f schema.sql
psql -U postgres -d cyberwing_banking -f seed.sql   # optional sample data
```

### 3. Backend setup

```bash
cd backend
cp .env.example .env
# Edit .env: set DB_USER, DB_PASSWORD, DB_NAME, and a strong JWT_SECRET
npm install
npm run dev      # starts on http://localhost:5000 (nodemon)
# or: npm start
```

### 4. Frontend setup

```bash
cd frontend
cp .env.example .env
# Edit .env if your backend runs on a different URL
npm install
npm run dev       # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser. You'll land on the home page — register a new account (starts with a demo balance of $1000) or log in with a seeded account below, then start transferring money.

Sample seeded login (password for all seeded users is `password123`):
- ali@example.com
- sara@example.com
- bilal@example.com

---

## Environment Variables

### backend/.env
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cyberwing_banking
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=change_this_to_a_long_random_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Database Schema

**users**
| Column      | Type          | Notes                     |
|-------------|---------------|----------------------------|
| id          | SERIAL PK     |                             |
| name        | VARCHAR(100)  |                             |
| email       | VARCHAR(150)  | UNIQUE                      |
| password    | VARCHAR(255)  | bcrypt hash                 |
| balance     | NUMERIC(14,2) | default 0, seeded with 1000 on registration |
| created_at  | TIMESTAMP     | default NOW()               |

**transactions**
| Column           | Type          | Notes                          |
|------------------|---------------|----------------------------------|
| id               | SERIAL PK     |                                  |
| sender_id        | INTEGER FK    | references users(id)             |
| receiver_id      | INTEGER FK    | references users(id)             |
| amount           | NUMERIC(14,2) | CHECK (amount > 0)               |
| transaction_date | TIMESTAMP     | default NOW()                     |

## Notes on Design Decisions

- **No ORM** — all queries are written in raw SQL via the `pg` library for full control and transparency, using parameterized queries throughout to prevent SQL injection.
- **Atomic transfers** — the transfer operation uses a PostgreSQL transaction (`BEGIN`/`COMMIT`/`ROLLBACK`) with row-level locking (`SELECT ... FOR UPDATE`) on both sender and receiver rows to prevent race conditions under concurrent transfers.
- **MVC architecture** on the backend: routes → controllers → models, with middleware for JWT auth, request validation (`express-validator`), and centralized error handling.

## Security Notes

- Change `JWT_SECRET` before any real deployment.
- Passwords are never stored or returned in plaintext.
- This is a learning/demo project — it is **not** intended for production financial use (no KYC, no real money movement, no rate limiting beyond basic validation).
