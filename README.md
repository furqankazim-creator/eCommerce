# Ehsaan Commerce

Mobile-first eCommerce storefront and admin control panel for Karachi Cash on Delivery (React + TypeScript + Tailwind CSS, Express + TypeScript, MongoDB + Mongoose, Cloudinary).

## Project Structure
- `client/` — React + Vite + TypeScript + Tailwind storefront and Admin UI
- `server/` — Express + TypeScript API, Mongoose schemas, JWT auth, rate limiting, and Cloudinary signed uploads

## Setup
1. **Server:** copy `server/.env.example` to `server/.env`, fill in `MONGODB_URI` and `JWT_SECRET`, then run:
   ```bash
   npm --prefix server install
   npm --prefix server run seed
   npm --prefix server run dev
   ```
2. **Client:**
   ```bash
   npm --prefix client install
   npm --prefix client run dev
   ```
