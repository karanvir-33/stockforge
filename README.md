# StockForge

StockForge is a full-stack trading dashboard with a public marketing site, authenticated trading interface, and Express/MongoDB API. It provides portfolio views, fund management, order placement, and watchlist data for a stock-trading experience.

**Live Demo:** https://stockforge-web.vercel.app

## Key Features

- User signup, login, logout, and session-based authentication
- Watchlist with buy/sell actions and portfolio-style charting
- Holdings, order history, available funds, deposits, and withdrawals
- Responsive marketing pages for products, pricing, support, and account opening

## Tech Stack

- **Frontend:** React, React Router, Vite
- **Dashboard:** React, React Router, Vite, Material UI, Chart.js
- **Backend:** Node.js, Express, MongoDB/Mongoose, Passport, Express Session
- **Data:** Axios, Finnhub API, MongoDB-backed sessions

## Setup & Run

Requires Node.js 26.x and MongoDB.

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with your local configuration:

```text
MONGO_URL=your_mongodb_connection_string
SECRET=your_session_secret
FINNHUB_API_KEY=your_finnhub_api_key
```

Start the backend server:

```bash
npm run dev
```

For a production-style run:

```bash
npm start
```

### 2. Marketing Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Dashboard

```bash
cd dashboard
npm install
```

Create a `.env` file in `dashboard/` pointing to the marketing frontend URL:

```text
VITE_FRONTEND_URL=http://localhost:5173
```

Start the dashboard:

```bash
npm run dev
```

## Folder Structure

```text
backend/     Express API, controllers, routes, models, and authentication
frontend/    Public StockForge marketing and support site
dashboard/   Authenticated trading dashboard
```