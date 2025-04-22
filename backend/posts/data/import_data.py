import json
import mysql.connector

# MySQL Database Connection
db = mysql.connector.connect(
    host="127.0.0.1",
    user="root",
    password="16082005Aa@",
    database="openmap_db"
)
cursor = db.cursor()

# Create Table for Buildings (if not exists)
cursor.execute("""
CREATE TABLE IF NOT EXISTS buildings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    lat DOUBLE NOT NULL,
    lon DOUBLE NOT NULL,
    building_type VARCHAR(255)
);
""")

# Load JSON File (Fix Path)
print("📂 Loading JSON file...")
with open(r"database/cNUST.json", "r", encoding="utf-8") as file:
    data = json.load(file)

print(f"🔍 Found {len(data.get('features', []))} buildings in NUST.json")

# Insert Data into MySQL
for feature in data.get("features", []):  # Ensure features exist
    props = feature.get("properties", {})
    geometry = feature.get("geometry", {})

    if geometry.get("type") == "Point":  # Ensure it's a valid point
        coordinates = geometry.get("coordinates", [])
        
        if len(coordinates) == 2:
            lon, lat = coordinates  # OSM stores (lon, lat) format
            
            # Check if the building is within H-12 coordinates
            if 33.6410 <= lat <= 33.6485 and 72.9845 <= lon <= 72.9935:
                name = props.get("name", "Unknown")
                building_type = props.get("building", "Unknown")

                print(f"📌 Checking building: {name} at {lat}, {lon}")

                # Avoid duplicates (Optional)
                cursor.execute("""
                SELECT COUNT(*) FROM buildings WHERE lat=%s AND lon=%s
                """, (lat, lon))
                if cursor.fetchone()[0] == 0:
                    try:
                        cursor.execute("""
                        INSERT INTO buildings (name, lat, lon, building_type)
                        VALUES (%s, %s, %s, %s)
                        """, (name, lat, lon, building_type))
                        print(f"✅ Inserted: {name} | {lat}, {lon}")
                    except mysql.connector.Error as err:
                        print(f"❌ MySQL Error: {err}")

# Commit Data
db.commit()
print("✔ Data committed successfully!")

cursor.close()
db.close()
print("✅ H-12 NUST buildings imported successfully!")
