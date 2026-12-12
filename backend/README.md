# BuildKart — Backend REST API

This is the dedicated Node.js & Express REST API server for BuildKart Construction Materials Marketplace.

## Features
- **Zero Config**: Uses built-in Node.js ES modules.
- **Persistent Data**: Lightweight file-based JSON store in `data/db.json`.
- **Complete Endpoints**:
  - `GET /api/health` - API server status
  - `GET /api/products` - Materials catalog with search, category & proximity filters
  - `POST /api/products` - Supplier adds new construction material SKU
  - `GET /api/categories` - 10 construction material categories
  - `GET /api/suppliers` & `PUT /api/suppliers/:id/settings` - Local yard discovery & logistics settings
  - `POST /api/quotes/compare` - Dynamic freight & landed cost calculation
  - `POST /api/quotes/request-bulk` - Bulk truckload quotation requests
  - `GET /api/orders` & `POST /api/orders` - Split-supplier checkout & gate OTP generation
  - `PATCH /api/orders/:id/status` - 5-stage order status progression
  - `GET /api/driver/trip` & `POST /api/driver/verify-otp` - Driver mobile trip dispatch & OTP confirmation
  - `GET /api/admin/metrics` & `POST /api/admin/suppliers/:id/approve` - Admin metrics & KYC approvals
  - `POST /api/estimator/calculate` - NBC compliant civil quantity estimator
  - `POST /api/auth/login` & `POST /api/auth/register` - Role-based authentication

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   Or run in auto-reload development mode:
   ```bash
   npm run dev
   ```

3. Server runs on `http://localhost:5000`.
