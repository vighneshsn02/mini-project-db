# Local Artisan Handicraft & Market
> **A direct-to-consumer fair commerce and cultural heritage preservation platform connecting rural Indian artisans directly with conscious patrons.**

---

## 🌟 Quick Start Guide (Get Running in 2 Minutes)

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **NPM**: v8.0.0 or higher

---

### 2. Start the Backend API Server
```bash
cd backend
npm install
npm run dev
```
- The backend server will boot on **http://localhost:5000**
- Health Check: [http://localhost:5000/api/health](http://localhost:5000/api/health)
- Interactive API Root: [http://localhost:5000/api](http://localhost:5000/api)

> **Database Note:** The backend automatically operates with an in-memory transactional store seeded with 10 master artisans, 30 handmade products, 8 categories, and heritage stories. No database installation is required for offline testing or project viva demonstrations! To connect PostgreSQL or Supabase, provide credentials in `backend/.env`.

---

### 3. Start the Frontend Application
In a separate terminal:
```bash
cd frontend
npm install
npm run dev
```
- The application will launch on **http://localhost:5173**

---

## 🔑 Pre-Configured Demo Accounts (1-Click Login)
The Login page features **1-Click Quick Demo Login** buttons for instant role evaluation:

| Role | Email Address | Password | Permissions & Portals |
| :--- | :--- | :--- | :--- |
| **Customer** | `aditi.rao@gmail.com` | `Password123!` | Browse, Cart, Wishlist, Place Orders, Review, AI Explainer |
| **Artisan** | `rajesh.naik@artisan.org` | `Password123!` | Studio Dashboard, Add/Edit Products, Stock Modifier (+/-), Order Fulfillment |
| **Admin** | `admin@artisanmarket.org` | `Password123!` | Platform Analytics, Artisan KYC Verification Queue, User Moderation |

---

## 🗺️ Key Features Tour

1. **Interactive GIS Artisan Atlas (`/explore-map`):**
   - Built with **Leaflet** & **React-Leaflet** using OpenStreetMap.
   - Plots verified artisan workshops across 8 Indian states.
   - Click any workshop in the sidebar to smoothly animate the camera and open the artisan card.
2. **Smart AI Recommendation & Cultural Provenance Engine:**
   - Content-based heuristic scoring based on category, material, region, and price proximity.
   - Cultural Provenance modal with Geographical Indication (GI) verification, step-by-step master technique, zero-plastic eco-footprint audit, and care guidelines.
3. **Customer Commerce Engine:**
   - Real-time cart calculations, Free Shipping Progress Bar (unlocked at ₹1,500), Wishlist, and Simulated Multi-Channel Checkout (COD & Simulated UPI).
   - 4-Stage visual order tracking stepper (`Order Placed` ➔ `Confirmed` ➔ `Shipped` ➔ `Delivered`).
4. **Artisan Studio Portal (`/artisan`):**
   - Real-time revenue analytics, inline stock increment/decrement, and order status fulfillment transitions.
5. **Admin Governance Portal (`/admin`):**
   - Platform KPIs, user moderation, and 1-Click Artisan KYC Verification queue (`Approve` / `Reject`).
6. **Academic Viva Dossier:**
   - Complete academic report, DFDs, ER diagrams, testing matrix, and Top 25 Viva Questions available at:
     [`docs/ACADEMIC_PROJECT_REPORT_AND_VIVA_GUIDE.md`](docs/ACADEMIC_PROJECT_REPORT_AND_VIVA_GUIDE.md)

---

## 🧪 Automated Test Verification
You can run automated test suites for any phase:
```bash
cd backend
node test_phase2.js   # Auth, Products, Artisans, Categories, Stories
node test_phase4.js   # Orders, Reviews, Wishlist, Stock Decrements
node test_phase5.js   # Admin KYC, Artisan Portals, Moderation
node test_phase6.js   # AI Recommendations, Cultural Explainer, GIS Coordinates
```
All **33/33 tests pass** with zero errors!

---

## 📂 Project Architecture

```
mini-project/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection & dual-mode store
│   │   ├── controllers/     # REST controllers (auth, products, artisans, orders, ai, admin)
│   │   ├── db/              # PostgreSQL schema, seed SQL, and in-memory mock store
│   │   ├── middleware/      # JWT auth, RBAC, Multer upload
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # AI recommendation & cultural knowledge service
│   │   └── server.js        # Express application entrypoint
│   └── test_phase*.js       # Automated test verification scripts
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components (ArtisanMap, RecommendedProducts, ProductCard, etc.)
│   │   ├── context/         # React Contexts (AuthContext, CartContext, WishlistContext)
│   │   ├── layouts/         # MainLayout, ArtisanLayout, AdminLayout
│   │   ├── pages/           # Public, Customer, Artisan, and Admin pages
│   │   ├── routes/          # AppRoutes and ProtectedRoute guards
│   │   └── services/        # Axios API client
│   └── vite.config.js       # Vite build configuration
└── docs/
    └── ACADEMIC_PROJECT_REPORT_AND_VIVA_GUIDE.md # Complete viva dossier & SRS
```

---
*Built with ❤️ for Indian Traditional Artisans & Engineering Mini-Project Excellence.*
