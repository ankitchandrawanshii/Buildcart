# BuildKart — Construction Materials Marketplace

> **Build Smarter. Buy Better. BuildKart.**

A modern, responsive, full-stack e-commerce marketplace exclusively designed for construction materials. It solves the real-world challenge of procuring heavy building materials (cement, steel, sand, bricks, aggregates, paint) delivered directly to construction sites from trusted local supplier yards.

---

## 📁 Clean Project Architecture

The project is clearly separated into two independent folders:

```
buildkart/
├── backend/          # Node.js + Express REST API Server
│   ├── data/         # Persistent database (db.json) & store engine
│   ├── routes/       # API endpoints (products, orders, suppliers, etc.)
│   ├── index.js      # Server entry point (Port 5000)
│   ├── package.json  # Backend dependencies (Express, CORS, Dotenv)
│   └── README.md
│
├── frontend/         # React 19 + Vite + Tailwind CSS Application
│   ├── src/          # Components, Context, Services, and Types
│   ├── public/       # Static assets & icons
│   ├── index.html    # Entry HTML
│   ├── vite.config.ts # Vite configuration with API proxy
│   ├── package.json  # Frontend dependencies (React, Lucide, Tailwind)
│   └── README.md
│
├── package.json      # Root runner for running both together
└── README.md         # This guide
```

---

## 🚀 How to Run the Project

You can run the project in **two simple ways**:

### Option 1: Run Backend and Frontend in Two Separate Terminals (Recommended)

#### Step 1: Start the Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```
*Backend will run at: `http://localhost:5000`*  
*Health Check: `http://localhost:5000/api/health`*

#### Step 2: Start the Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
*Frontend will open at: `http://localhost:5173`*

---

### Option 2: Run Both with One Command from the Root Folder
```bash
npm run dev
```
*(Runs both backend on port 5000 and frontend on port 5173 concurrently)*

---

## 🏗️ Real-World Problem & Solution

| Problem Faced by Builders & Contractors | How BuildKart Solves It |
|---|---|
| **Opaque Pricing & Middlemen** | Direct access to local manufacturer yards with transparent per-unit rates (bags, tonnes, truckloads). |
| **Site Delivery Delays** | Choice between **Express Site Delivery** (under 3 hours) and **Supplier Truck Fleet**. |
| **Weight & Tampering Anxiety** | Digital weighbridge certificates and secure 4-digit site gate OTP verification. |
| **Scattered Supplier Comparison** | Real-time **Supplier Price Matrix** comparing rate + freight to deliver best landed cost. |
| **Civil Material Estimation** | Built-in **NBC Civil Quantity Estimator** calculating cement, steel, sand, and bricks for site sq.ft. |

---

## 🎯 Portals & Navigation
- **Contractor Marketplace**: Browse categories, filter by proximity (5 km, 10 km, 20 km), compare prices, and order to your site.
- **Live Order Tracking**: 5-stage progress (Placed → Yard Confirmed → Weighed → Dispatched → Delivered on Site).
- **Supplier Hub**: Manage materials catalog, incoming orders, and yard logistics.
- **Driver Fleet**: Delivery driver mobile trip dashboard with GPS status and digital OTP verification.
- **Admin Oversight**: Real-time GMV metrics and supplier yard KYC approvals.
