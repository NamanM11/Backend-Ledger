# Backend Ledger

REST API for a ledger-based payment system. Users register, open accounts, transfer funds, and check balances.

**Stack:** Node.js · Express 5 · MongoDB (Mongoose) · JWT · Nodemailer

---

## Core Concepts

**Ledger-based balance** — Balance is not stored on the account. It is computed from immutable ledger entries: `balance = credits − debits`.

**Double-entry transfers** — Every transfer creates a `DEBIT` on the sender and a `CREDIT` on the receiver. Ledger entries cannot be updated or deleted.

**Idempotency** — Each transaction requires a unique `idempotencyKey`. Retrying with the same key returns the existing result instead of processing twice.

**MongoDB transactions** — Debit, credit, and status updates run inside a session so they commit or roll back together.

**JWT auth** — Token via cookie (`token`) or `Authorization: Bearer <token>`. Logout blacklists the token (3-day TTL).

---

## Setup

```bash
npm install
```

Create `.env`:

```env
MONGO_URI=mongodb://localhost:27017/backend-ledger
JWT_SECRET=your-secret-key

# Optional — email notifications
EMAIL_USER=your-email@gmail.com
CLIENT_ID=...
CLIENT_SECRET=...
REFRESH_TOKEN=...
```

```bash
npm run dev   # development (port 3000)
npm start     # production
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/` | No | Health check |
| `POST` | `/api/auth/register` | No | Register (`name`, `email`, `password`) |
| `POST` | `/api/auth/login` | No | Login (`email`, `password`) |
| `POST` | `/api/auth/logout` | No | Logout (blacklists token) |
| `POST` | `/api/account/` | Yes | Create account |
| `GET` | `/api/account/` | Yes | List user's accounts |
| `GET` | `/api/account/balance/:accountId` | Yes | Get balance from ledger |
| `POST` | `/api/transactions/` | Yes | Transfer (`fromAccount`, `toAccount`, `amount`, `idempotencyKey`) |
| `POST` | `/api/transactions/system/initial-funds` | System user | Seed funds (`toAccount`, `amount`, `idempotencyKey`) |

> System initial-funds requires a user with `systemUser: true` and an associated account in MongoDB.

---

## Project Layout

```
src/
├── controllers/   # auth, account, transaction
├── models/        # user, account, transaction, ledger, tokenBlackList
├── routes/
├── middleware/    # JWT + system-user auth
├── services/      # email (Gmail OAuth2)
└── config/        # MongoDB connection
```
