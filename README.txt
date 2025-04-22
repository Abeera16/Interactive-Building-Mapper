README - OPENMAP_PROJECT
=========================

🗺️ H-12 sector OpenMap Visualizer  
----------------------------------
A full-stack application that allows users to view, search, and manage NUST campus buildings using OpenStreetMap data, Django backend, and a Vite + React + Leaflet frontend.


⚙️ INSTALLATION & RUN
----------------------

1️⃣ Backend Setup (Django)
---------------------------
> cd OPENMAP_PROJECT
> .\env\Scripts\activate
> pip install -r requirements.txt  (if exists, or manually install django, pymysql, cryptography)

Update DB settings in:
    backend/core/settings.py or backend/settings.py

Run migrations and server:
> cd backend
> python manage.py makemigrations
> python manage.py migrate
> python manage.py runserver

2️⃣ Frontend Setup (React + Vite)
---------------------------------
> cd frontend
> npm install
> npm run dev     (DO NOT use `npm start` – this is a Vite app!)

🌐 How the App Works
--------------------
- Map is displayed using Leaflet.
- Building data is pulled from OpenStreetMap or Django DB.
- Users can search/view campus buildings like SEECS.
- Admin users can add buildings via the frontend or API.
- All building data is saved in SQLite or MySQL DB.

🛠️ Troubleshooting
-------------------
- If you see `RuntimeError: 'cryptography' package is required...`:
    > pip install cryptography

- If MySQL errors appear, verify your `settings.py` credentials and ensure the user uses `mysql_native_password`.

- If `npm start` fails, use `npm run dev` (Vite projects don’t use `start`).

📌 Notes
--------
- Leaflet CSS should be included in `index.html` or `main.jsx`.
- This is a development setup. For production, use build tools like `npm run build` and proper Django static setup.
