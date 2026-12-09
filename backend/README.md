# UniCart Backend

Express + MongoDB REST API for **UniCart – Smart Campus Store & Warehouse Management System**.

## Structure

- `config/` — Environment validation & MongoDB connection
- `controllers/` — Route handlers
- `middleware/` — Auth, role-check, validation, rate-limit, error handling
- `models/` — Mongoose schemas (`User`, `Category`, `Product`, `Cart`, `Order`, `Notification`)
- `routes/` — REST endpoints under `/api`
- `services/` — Business logic & atomic stock reservation
- `utils/` — Helpers (pickup codes, token signing, upload fallback)
- `seed/` — Database seed script (`npm run seed`)
- `uploads/` — Local image upload fallback when Cloudinary env keys are absent

## Setup

1. Copy `.env.example` to `.env` and fill in `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Health check: `GET http://localhost:5000/api/health`
