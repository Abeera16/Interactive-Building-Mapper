<div align="center">

# 🗺️ Interactive Building Mapper

**A full-stack interactive campus map for the NUST H-12 sector, built with React + Leaflet on a Django REST API and OpenStreetMap data.**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-5.1-092E20?logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/Django_REST_Framework-API-A30000)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-react--leaflet-199900?logo=leaflet&logoColor=white)
![OpenStreetMap](https://img.shields.io/badge/OpenStreetMap-data-7EBC6F?logo=openstreetmap&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-supported-4479A1?logo=mysql&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-supported-4169E1?logo=postgresql&logoColor=white)

</div>

---

## 📖 Overview

**Interactive Building Mapper** lets users explore, search and curate the buildings of the NUST **H-12** campus on a live map. Building locations come from **OpenStreetMap (Overpass) GeoJSON**, are stored in a relational database and are served through a **Django REST Framework** API to a **React + Leaflet** frontend.

Unnamed map points can be selected directly on the map and given a name, height and colour, which turns raw OpenStreetMap geometry into a searchable, community-curated building directory.

## ✨ Features

- **Interactive map**: OpenStreetMap tiles rendered with Leaflet, with markers and popups for every building.
- **Building search**: look up a building by name (for example *SEECS*) and see only the matching markers on the map.
- **Map-driven data entry**: click an unnamed location on the map, fill in a name, height and colour, and save it back through the API.
- **Create-or-update API**: posting a building at an existing coordinate updates it, so no duplicates are created.
- **OSM data pipeline**: Python scripts filter OpenStreetMap GeoJSON points to the H-12 bounding box and load them into the database.
- **Database flexibility**: MySQL for local development, and PostgreSQL through a `DATABASE_URL` connection string.
- **Deployment-ready settings**: environment-based configuration, CORS allow-list, WhiteNoise static serving and Gunicorn.

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 6, React Router 7, Leaflet 1.9 / react-leaflet 5, Axios |
| **Backend** | Python, Django 5.1, Django REST Framework, django-cors-headers |
| **Database** | MySQL (local) or PostgreSQL (`DATABASE_URL`) via `dj-database-url` / `psycopg2` |
| **Geospatial data** | OpenStreetMap / Overpass Turbo GeoJSON export |
| **Serving** | Gunicorn, WhiteNoise |

## 🏗️ Architecture

```mermaid
flowchart LR
    OSM[(OpenStreetMap<br/>Overpass GeoJSON)] -->|filter to H-12 bounding box| S[Import scripts<br/>Python]
    S --> DB[(MySQL / PostgreSQL)]
    DB <--> API[Django REST API<br/>/api/posts/]
    API <-->|JSON over HTTP · Axios| UI[React + Leaflet<br/>Vite frontend]
    UI -->|search · select · add building| User((User))
```

## 🔌 API Reference

Base path: `/api/posts/`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/buildings/` | List all buildings |
| `GET` | `/buildings/<osm_id>/` | Retrieve one building by its OSM id (`404` if not found) |
| `GET` | `/available-locations/` | Locations that have no name yet (`id`, `lat`, `lon`) |
| `POST` | `/buildings/add/` | Create a building, or update it if a record already exists at the same `lat`/`lon` |

**Example `POST /api/posts/buildings/add/` body**

```json
{
  "name": "SEECS",
  "lat": 33.6425,
  "lon": 72.9902,
  "height": 12,
  "color": "grey",
  "osm_id": "123456"
}
```

**Data model (`buildings` table)**

| Field | Type | Notes |
|---|---|---|
| `name` | `CharField(255)` | Empty for locations that still need a name |
| `osm_id` | `CharField(50)` | OpenStreetMap identifier |
| `lat`, `lon` | `FloatField` | Coordinates |
| `height` | `FloatField` (nullable) | Building height |
| `color` | `CharField(50)` (nullable) | Display colour |

## 📁 Project Structure

```
Interactive-Building-Mapper/
├── backend/
│   ├── core/                  # Django project (settings, urls, wsgi/asgi)
│   ├── posts/                 # Buildings app (model, serializers, views, migrations)
│   │   ├── api/               # REST endpoints
│   │   └── data/import_data.py
│   ├── main.py                # Django management entry point (manage.py equivalent)
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── App.jsx            # Routes and shared state
│       └── components/        # Dashboard, AddBuilding, Add_/Select_MapComponent
├── database/cNUST.json        # OpenStreetMap GeoJSON export (point features)
└── scripts/fetch_osm_data.py  # GeoJSON → database loader
```

## 🚀 Getting Started

### Prerequisites

- Python 3.12+
- Node.js 18+ and npm
- MySQL 8 (or a PostgreSQL database and its connection URL)

### 1. Clone the repository

```bash
git clone https://github.com/Abeera16/Interactive-Building-Mapper.git
cd Interactive-Building-Mapper
```

### 2. Backend (Django)

```bash
cd backend
python -m venv env
# Windows: env\Scripts\activate      macOS/Linux: source env/bin/activate

pip install -r requirements.txt
pip install pymysql cryptography      # MySQL driver used by the project
```

Create `backend/.env` (never commit this file):

```env
SECRET_KEY=replace-with-a-long-random-string
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173

# Local MySQL
DB_NAME=openmap_db
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_HOST=127.0.0.1
DB_PORT=3306

# Or use PostgreSQL instead (takes precedence when set)
# DATABASE_URL=postgres://user:password@host:5432/dbname
```

Create the database, then migrate and run the server:

```bash
# In MySQL: CREATE DATABASE openmap_db;
python main.py migrate
python main.py runserver
```

The API is now available at `http://127.0.0.1:8000/api/posts/buildings/`.

### 3. Load the OpenStreetMap data

`database/cNUST.json` is an Overpass Turbo GeoJSON export. Update the connection settings at the top of `backend/posts/data/import_data.py` (or `scripts/fetch_osm_data.py`) to match your database, then run:

```bash
python posts/data/import_data.py
```

The importer keeps only point features inside the H-12 bounding box (latitude 33.6410 to 33.6485, longitude 72.9845 to 72.9935) and skips duplicates.

> 🔒 **Security:** keep database credentials in environment variables or a git-ignored file, never in source code.

### 4. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Use `npm run dev` (not `npm start`, since this is a Vite app).

## 🧭 Using the App

| Page | Route | What you can do |
|---|---|---|
| Dashboard | `/` | Entry point with links to the two workflows |
| Add a Building | `/add-building` | Click an unnamed marker, enter a name, height and colour, then save |
| Select a Building | `/select-building` | Search by name and view matching buildings on the map |

<!--
📸 Add screenshots here once you have them, for example:
![Dashboard](docs/dashboard.png)
![Search](docs/search.png)
-->

## 🛣️ Roadmap

- [ ] Move the API base URL (`http://127.0.0.1:8000`) into a Vite environment variable
- [ ] Add backend unit tests for the REST endpoints
- [ ] Add `pymysql` and `cryptography` to `requirements.txt`
- [ ] Read database credentials from environment variables in the import scripts
- [ ] Render building footprints as polygons, not just point markers
- [ ] Add user authentication for the admin workflow
- [ ] Deploy the frontend and API with a public demo link

## 🙋 Author

**Abeera Amir**, Computer Science undergraduate at NUST.

[GitHub](https://github.com/Abeera16) · [LinkedIn](https://www.linkedin.com/in/abeera-amir-476aa72b1/)

---

<div align="center">Built with 🗺️ OpenStreetMap data, Django and React.</div>
