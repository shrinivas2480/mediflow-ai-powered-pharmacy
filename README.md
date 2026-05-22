# Medical Inventory Management & Drug Tracking System

A modern medical inventory and drug tracking system built with React, Tailwind CSS, Node.js, Express, MongoDB, and AI-enabled analytics.

## Features
- Secure login / JWT authentication with admin and pharmacist roles
- Dashboard with total medicines, expiry alerts, low stock alerts, sales analytics and AI insights
- CRUD medicine inventory management with batch, supplier, storage location and QR code support
- Expiry management for expired and soon-to-expire items
- Supplier management and reports
- AI prediction logic for expiry risk and stock recommendations
- Email and WhatsApp alerts via Twilio
- Voice command assistant for inventory navigation
- QR code scanning support for medicine lookup
- PDF report generation
- Responsive modern UI with professional healthcare dashboard styling

## Tech Stack
- Frontend: React, Tailwind CSS, Vite, Framer Motion, Recharts
- Backend: Node.js, Express, MongoDB, JWT
- Database: MongoDB

## Setup

### Backend
1. Open `backend` folder.
2. Copy `.env.example` to `.env` and configure values.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed sample data:
   ```bash
   npm run seed
   ```
5. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend
1. Open `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```5. Open the public landing page at `http://localhost:5173/` and sign in to access the app at `http://localhost:5173/app`.
## API Endpoints
- `POST /api/auth/login`
- `POST /api/auth/register` (admin only)
- `GET /api/medicines`
- `POST /api/medicines`
- `PUT /api/medicines/:id`
- `DELETE /api/medicines/:id`
- `GET /api/medicines/scan/:id`
- `GET /api/analytics/dashboard`
- `GET /api/analytics/insights`
- `POST /api/notifications/low-stock`
- `POST /api/notifications/expiry-alert`
- `GET /api/reports/pdf/:type`

## Sample Credentials
- Email: `admin@pharma.com`
- Password: `Admin123!`

## Notes
- Ensure `MONGO_URI`, `JWT_SECRET`, `EMAIL_*`, `TWILIO_*`, and `TWILIO_PHONE_NUMBER` values are configured in `.env` before running.
- SMS alerts require `TWILIO_PHONE_NUMBER` to be a valid Twilio number for sending SMS.
- Replace the example SMTP host in `.env` with your real email provider details. The default `smtp.example.com` will not work.
- Use the frontend environment variable `VITE_API_URL` to point to backend if deployed.

## Deployment
### Frontend
1. Open `frontend`.
2. Create `.env` from `.env.example` and set `VITE_API_URL` to your deployed API URL.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Build production files:
   ```bash
   npm run build
   ```
5. Deploy the `dist` folder to a static host or use a full-stack host.

### Backend
1. Open `backend`.
2. Create `.env` from `.env.example` and set your real production values.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Single-host deployment option
If you want both frontend and backend on one host, build the frontend and serve it from the backend.
1. Run in the `backend` folder:
   ```bash
   npm run build
   ```
2. Start the backend in production:
   ```bash
   NODE_ENV=production npm start
   ```
3. The app will serve the built frontend from `frontend/dist`.

### Recommended hosting
- Frontend: Vercel or Netlify
- Backend: Render, Railway, or Fly.io
- Full-stack on one host: Render or Railway

### Custom domain
- Point `www.yourdomain.com` to your frontend host.
- Set the custom domain in the hosting dashboard.
- Set `VITE_API_URL` to your backend API URL so the site works anywhere.
