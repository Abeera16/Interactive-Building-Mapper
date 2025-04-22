import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import axios from "axios";
import Dashboard from "./components/Dashboard";
import AddMapComponent from "./components/Add_MapComponent";
import SelectMapComponent from "./components/Select_MapComponent";
import AddBuilding from "./components/AddBuilding";
import './styles.css';



const App = () => {
  const [availableLocations, setAvailableLocations] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBuildings, setFilteredBuildings] = useState([]);

  // Fetch unnamed locations (where name = NULL) & existing buildings
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/posts/available-locations/")
      .then(response => {
        console.log("Fetched available locations:", response.data); // Debugging
        setAvailableLocations(response.data);
      })
      .catch(error => console.error("Error fetching available locations:", error));

    axios.get("http://127.0.0.1:8000/api/posts/buildings/")
      .then(response => setBuildings(response.data))
      .catch(error => console.error("Error fetching buildings:", error));
  }, []);

  // When a building is added, update UI
  const handleBuildingAdded = (newBuilding) => {
    setBuildings([...buildings, newBuilding]);

    // Remove the location from available locations
    setAvailableLocations(availableLocations.filter(
      loc => loc.lat !== newBuilding.lat || loc.lon !== newBuilding.lon
    ));
  };

  // Remove location from available locations
  const handleLocationRemoved = (location) => {
    setAvailableLocations(availableLocations.filter(
      loc => loc.lat !== location.lat || loc.lon !== location.lon
    ));
  };

  // Function to handle search
  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      setFilteredBuildings([]); // If search is empty, remove markers and table
    } else {
      const results = buildings.filter(building => 
        building.name && building.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBuildings(results);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-building" element={
          <div style={{ padding: "20px", textAlign: "center" }}>
           <h2 className="header-title">Add a Building in H-12</h2>
            <AddMapComponent availableLocations={availableLocations} onLocationSelect={setSelectedLocation} />
            <AddBuilding 
              selectedLocation={selectedLocation} 
              onBuildingAdded={handleBuildingAdded} 
              onLocationRemoved={handleLocationRemoved}
            />
          </div>
        } />
        <Route path="/select-building" element={
          <div style={{ padding: "20px", textAlign: "center" }}>
            <h2 className="header-title">Select a Building in H-12</h2>
            <input 
              type="text"
              placeholder="Search for a building (e.g., SEECS)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: "10px", width: "300px", fontSize: "16px" }}
            />
            <button onClick={handleSearch} style={{ marginLeft: "10px", padding: "10px" }}>
              Search
            </button>
            {filteredBuildings.length > 0 && <SelectMapComponent buildings={filteredBuildings} />}
            {filteredBuildings.length > 0 && (
              <table border="1" style={{ margin: "20px auto", width: "80%", textAlign: "left" }}>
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
        } />
      </Routes>
    </Router>
  );
};

export default App;