import json
import mysql.connector

# Path to your exported Overpass Turbo JSON file
json_file_path = r"C:\Users\DELL\Downloads\cNUST.json"  # Update this with the actual path

# Connect to MySQL
try:
    conn = mysql.connector.connect(
        host="127.0.0.1",
        user="root",
        password="16082005Aa@",  # Change to your MySQL password
        database="openmap_db"
    )
    cursor = conn.cursor()

    # Ensure the table exists with correct columns
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS buildings (
        osm_id VARCHAR(50) PRIMARY KEY,
        lat DOUBLE,
        lon DOUBLE,
        name VARCHAR(255),
        height VARCHAR(50),
        color VARCHAR(50)
    )
    """)

    # Read the exported JSON file
    with open(json_file_path, "r", encoding="utf-8") as file:
        data = json.load(file)

    # Insert data into MySQL
    for feature in data.get('features', []):  # Correct key to access building data
        properties = feature.get('properties', {})
        geometry = feature.get('geometry', {})

        osm_id = properties.get('@id')  # Unique OSM ID
        name = properties.get('name', None)  # Building name
        height = properties.get('building:levels', None)  # Height is stored as levels
        color = properties.get('color', None)  # Color (if exists)
        
        # Extract coordinates
        coordinates = geometry.get('coordinates', [])
        if coordinates and isinstance(coordinates, list):
            lon, lat = coordinates  # GeoJSON stores [lon, lat] order
        else:
            continue  # Skip if no coordinates

        # Insert data into MySQL
        sql = """
        INSERT INTO buildings (osm_id, lat, lon, name, height, color) 
        VALUES (%s, %s, %s, %s, %s, %s)
        ON DUPLICATE KEY UPDATE 
        lat = VALUES(lat), lon = VALUES(lon), name = VALUES(name), 
        height = VALUES(height), color = VALUES(color)
        """
        values = (osm_id, lat, lon, name, height, color)

        cursor.execute(sql, values)

    conn.commit()
    print("Data successfully imported from JSON and stored in MySQL with height and color!")

except FileNotFoundError:
    print(f"Error: JSON file not found at {json_file_path}")

except json.JSONDecodeError:
    print("Error: JSON file is not properly formatted")

except mysql.connector.Error as err:
    print(f"Database Error: {err}")

finally:
    if 'cursor' in locals():
        cursor.close()
    if 'conn' in locals():
        conn.close()
