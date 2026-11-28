# KSHETRA (क्षेत्र)
### Interactive India Travel Discovery, Cultural Exploration & Intelligent Itinerary Planner

> A serious, full-stack MERN platform built for college project demonstration and viva defense, combining national interactive cartography, city-level split-screen destination discovery, and discrete route optimization using the Traveling Salesperson Problem (TSP) heuristic algorithm.

---

## 1. Project Overview & Central Flow

Kshetra enables users to explore India geographically through a seamless drill-down journey:

$$\text{Explore India} \longrightarrow \text{Select a State} \longrightarrow \text{Explore Cities} \longrightarrow \text{Discover Places} \longrightarrow \text{Build Journey} \longrightarrow \text{Optimise Route}$$

### Key Pillars:
1. **Interactive National Cartography**: All 28 States and 8 Union Territories rendered via accurate GeoJSON boundaries with hover cards, regional focus filters, and drill-down navigation.
2. **Dynamic State Exploration**: Comprehensive cultural overview, geographical terrain, river systems, historical epochs, and interactive state hub maps.
3. **Split-Screen City Discovery (Kolkata Deep-Dive)**: Left editorial travel narrative paired with an interactive right Leaflet map. Multi-category filtering across 9 cultural categories (Heritage, Temples, Street Food, Culture, Museums, Bazaars, Nature, etc.).
4. **Persistent "My Journey" Tray**: Multi-destination collection drawer synchronized with `localStorage` that persists across category switches.
5. **Intelligent Route Planner (TSP 2-Opt Solver)**: Solves the Traveling Salesperson Problem using Nearest Neighbor heuristic + 2-Opt local search refinement, calculating realistic road directions (via Express OSRM proxy) and chronological itineraries.
6. **JWT Authentication & Saved Itineraries**: Secure user registration, password hashing with `bcryptjs`, and full CRUD for personal saved routes in MongoDB.

---

## 2. Strict Technology Stack: MERN Only

| Layer | Technologies Used |
|---|---|
| **Frontend** | React 18, Vite, React Router v6, React Leaflet, Leaflet, Axios, Lucide React, Pure CSS3 |
| **Backend** | Node.js, Express.js (REST APIs, routing, controllers, error middleware) |
| **Database** | MongoDB (v8+), Mongoose ODM (`2dsphere` geospatial indexing) |
| **Security** | JSON Web Tokens (JWT), bcryptjs password hashing, protected route middleware |
| **Styling** | Pure CSS3 Design System (Apple-inspired editorial luxury, warm ivory parchment palette, desktop targeted 1280px–1920px) |

---

## 3. How the Route Optimization Algorithm Works (Viva Defense)

When an examiner asks: *"How does your route sequencer actually work?"*, explain the following 3-step pipeline:

1. **Why Brute Force Fails ($NP\text{-hard}$)**:
   - For $N$ destinations, evaluating all permutations requires $(N-1)!$ checks. For 10 places, that is $362,880$ routes; for 15 places, over $43\text{ billion}$ routes.
2. **Step 1: Nearest Neighbor Heuristic ($O(N^2)$)**:
   - An $N \times N$ distance matrix is computed using the **Haversine spherical distance formula** ($R = 6,371\text{ km}$).
   - Starting from the user's selected starting stop, the algorithm greedily visits the closest unvisited stop next until all destinations are linked.
3. **Step 2: 2-Opt Local Search (Untangling Crossing Paths)**:
   - Nearest Neighbor often produces crossing route segments. The algorithm evaluates candidate edge reversals:
     $$\Delta = (D_{a,c} + D_{b,d}) - (D_{a,b} + D_{c,d})$$
   - Whenever $\Delta < 0$, reversing the sub-sequence $[i \dots k]$ untangles the crisscross and strictly shortens the total path. The loop repeats until no further 2-opt swaps improve the distance (local optimum).
4. **Step 3: Road Geometry & Timetable Reconciler**:
   - The optimized sequence is routed through the **OSRM (Open Source Routing Machine)** service via the Express backend to obtain actual road coordinates and driving/walking durations (with mathematical Haversine fallback).
   - Arrival, recommended visit duration, and departure times are calculated chronologically.

---

## 4. Database Schema Hierarchy

```mermaid
erDiagram
    STATE ||--o{ CITY : contains
    CITY ||--o{ DESTINATION : locates
    CATEGORY ||--o{ DESTINATION : classifies
    USER ||--o{ ITINERARY : owns
    DESTINATION ||--o{ ITINERARY : includes

    STATE {
        string name
        string slug
        string capital
        string region
        boolean isFeatured
        object coordinates
    }
    CITY {
        string name
        string slug
        string tagline
        string heroImage
        object coordinates
    }
    DESTINATION {
        string name
        string slug
        string specialty
        string openingHours
        number recommendedDuration
        object location_2dsphere
    }
    ITINERARY {
        string title
        string travelMode
        array destinations
        object routeSummary
    }
```

---

## 5. Quick Start Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB running on `mongodb://127.0.0.1:27017`

### 1. Seed the Database
Populate all 36 Indian States/UTs, 9 categories, featured cities, 25+ verified Kolkata destinations, and demo user:
```bash
npm run seed
```

### 2. Start Backend API Server (Port 5000)
```bash
npm run server
```

### 3. Start Frontend Client (Port 5173)
In a separate terminal:
```bash
npm run client
```
Open your browser to: **`http://localhost:5173`**

### Pre-Configured Demo Login
- **Email**: `traveler@kshetra.in`
- **Password**: `Traveler@123`
- Or click the **"Instant Demo Login"** button inside the Sign In modal.

