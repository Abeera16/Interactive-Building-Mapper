import { useState, useEffect } from "react";
import axios from "axios";
import MapComponent from "./Select_MapComponent";
import './SelectBuilding.css'; // Import the CSS file

const SelectBuildingPage = () => {
  const [buildings, setBuildings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBuildings, setFilteredBuildings] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/posts/buildings/")
      .then(response => setBuildings(response.data))
      .catch(error => console.error("Error fetching buildings:", error));
  }, []);

  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setFilteredBuildings([]);
    } else {
      const results = buildings.filter(building =>
        building.name && building.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBuildings(results);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h2>Select a Building</h2>
        <input 
          type="text"
          placeholder="Search for a building (e.g., SEECS)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "10px", width: "300px", fontSize: "16px" }}
        />
        <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "10px" }}>Search</button>
      </div>

      <div className="map-container">
        <MapComponent buildings={filteredBuildings} />
      </div>

      <div className="table-container">
        {searchTerm && filteredBuildings.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>OSM ID</th>
                <th>Latitude</th>
                <th>Longitude</th>
                <th>Height</th>
                <th>Color</th>
              </tr>
            </thead>
            <tbody>
              {filteredBuildings.map((b, index) => (
                <tr key={index}>
                  <td>{b.name || "Unknown"}</td>
                  <td>{b.osm_id}</td>
                  <td>{b.lat}</td>
                  <td>{b.lon}</td>
                  <td>{b.height || "N/A"}</td>
                  <td>{b.color || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {searchTerm && filteredBuildings.length === 0 && <p>No building found</p>}
      </div>
    </div>
  );
};

export default SelectBuildingPage;