# CitySync AI — Nagpur Prototype

A working prototype of the AI-powered urban infrastructure coordination platform
described in the project brief, scoped to **Nagpur**. Departments register their
projects, the backend runs spatial + temporal conflict detection between them, and
a What-If Simulator lets an administrator test schedule changes before approving them.

**Stack:** FastAPI (Python) backend + React frontend + Leaflet/OpenStreetMap map
(no API key required to run) + SQLite database.

---

## 1. What's included

```
citysync/
├── backend/
│   ├── main.py            # FastAPI app & all routes
│   ├── models.py          # SQLAlchemy Project model
│   ├── schemas.py         # Pydantic request/response schemas
│   ├── conflict_engine.py # Spatial+temporal conflict detection & what-if logic
│   ├── seed_data.py       # 8 sample Nagpur projects (pre-loaded on first run)
│   ├── database.py        # SQLite engine/session setup
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.js, App.css      # Shell, nav, design system
    │   ├── api.js                # API client
    │   └── components/
    │       ├── Dashboard.js
    │       ├── MapView.js
    │       ├── ProjectList.js
    │       ├── ProjectForm.js
    │       ├── ConflictAlerts.js
    │       └── WhatIfSimulator.js
    └── package.json
```

## 2. Prerequisites

| Tool | Version | Check with |
|---|---|---|
| Python | 3.10+ | `python3 --version` |
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |

No Google Cloud account or API key is required to run the prototype — the map
uses free OpenStreetMap tiles by default. Instructions to switch to Google Maps
are in section 6.

## 3. Step-by-step: run the backend

```bash
cd citysync/backend

# 1. Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the API server
uvicorn main:app --reload --port 8000
```

- The database (`citysync.db`, SQLite) is created automatically on first run.
- 8 sample Nagpur projects are seeded automatically the first time the app starts
  (Wardha Road, Amravati Road, Kamptee Road, Central Avenue — chosen so a few
  real conflicts show up immediately).
- Interactive API docs: **http://localhost:8000/docs**
- Health check: **http://localhost:8000/api/health**

## 4. Step-by-step: run the frontend

Open a second terminal (leave the backend running):

```bash
cd citysync/frontend

# 1. Install dependencies
npm install

# 2. (Optional) configure the API URL
cp .env.example .env
# edit .env if your backend isn't on http://localhost:8000

# 3. Start the dev server
npm start
```

The app opens at **http://localhost:3000** with four sections in the sidebar:
Dashboard, City Map, Projects, and What-If Simulator.

## 5. API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service check |
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects/{id}` | Get one project |
| PUT | `/api/projects/{id}` | Update a project |
| DELETE | `/api/projects/{id}` | Delete a project |
| GET | `/api/conflicts` | Run conflict detection across all projects |
| GET | `/api/dashboard/stats` | Aggregate counts for the dashboard |
| POST | `/api/whatif` | `{ project_id, delay_days }` → simulated timeline + newly affected projects |

Full interactive schema (request/response bodies, try-it-out) is at `/docs`
once the backend is running.

### How conflict detection works (`conflict_engine.py`)
1. **Spatial check** — haversine distance between two projects' coordinates;
   flagged if within 400m (tunable via `PROXIMITY_THRESHOLD_METERS`).
2. **Temporal check** — do their date ranges overlap?
3. If both are true, the pair is classified:
   - **High** — a road project overlaps a utility dig (water/gas/drainage/
     electricity/telecom) → recommends finishing the dig before resurfacing.
   - **Medium** — two utility digs overlap, or two road projects overlap →
     recommends a joint excavation window or merged works.
   - **Low** — same area/time but different types with no direct excavation
     conflict → recommends departments confirm there's no interference.

### How the What-If Simulator works
`POST /api/whatif` shifts a project's start/end dates by `delay_days` (positive
= delay, negative = pull earlier) without touching the database, then re-runs
the same spatial+temporal check against every other project to show exactly
what would newly conflict if that schedule change were approved.

## 6. Switching the map to Google Maps

The prototype ships with Leaflet + OpenStreetMap so it works immediately with
no signup. If you'd rather use Google Maps:

1. **Get an API key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/) → create/select a project.
   - Enable the **Maps JavaScript API** (and **Places API** if you want address autocomplete).
   - Create an API key under *APIs & Services → Credentials*, and restrict it
     to your domain / `http://localhost:3000` for development.
2. **Add the key**
   ```bash
   # frontend/.env
   REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
   ```
3. **Swap the map library**
   ```bash
   cd frontend
   npm install @react-google-maps/api
   ```
   Then in `src/components/MapView.js`, replace the `MapContainer`/`TileLayer`/
   `CircleMarker` (react-leaflet) with `GoogleMap`/`MarkerF` from
   `@react-google-maps/api`, using `process.env.REACT_APP_GOOGLE_MAPS_API_KEY`
   in the `useJsApiLoader` hook. The rest of the app (API client, data shape,
   popups' content) does not need to change — only the map rendering component.

## 7. Extending the prototype (suggested next steps)

- **Auth & roles** — separate logins per department so each can only edit its
  own projects (FastAPI + OAuth2/JWT).
- **Dependencies graph** — the `dependencies` field on each project is already
  in the data model; add a graph view (e.g. with `react-flow`) to visualize
  project chains like Water → Gas → Road.
- **Road-segment geometry** — projects currently store a single lat/lng point.
  For more accurate proximity checks, store a polyline per project and check
  segment intersection instead of point distance.
- **Notifications** — email/SMS alerts to department heads when a new conflict
  is detected (e.g. via a scheduled job that polls `/api/conflicts`).
- **Postgres + PostGIS** — swap SQLite for Postgres with PostGIS for
  production-grade geospatial queries as the number of projects grows.
- **Deployment** — containerize both services (Dockerfile per service +
  docker-compose), deploy backend to Render/Railway/EC2 and frontend to
  Vercel/Netlify, pointing `REACT_APP_API_URL` at the deployed backend.

## 8. Troubleshooting

- **Frontend shows "Could not reach the CitySync API"** — confirm the backend
  is running on port 8000 and `REACT_APP_API_URL` in `frontend/.env` matches.
- **CORS errors in the browser console** — the backend allows all origins by
  default for this prototype (`allow_origins=["*"]` in `main.py`); tighten
  this to your actual frontend origin before deploying publicly.
- **Map tiles not loading** — OpenStreetMap tiles need internet access; if
  you're on a fully offline network, host your own tile server or switch to
  Google Maps as described above.
