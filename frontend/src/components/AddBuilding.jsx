import React, { useState, useEffect } from "react";
import axios from "axios";
import './Dashboard.css';

const AddBuilding = ({ selectedLocation, onBuildingAdded, onLocationRemoved }) => {
  const [buildingName, setBuildingName] = useState("");
  const [height, setHeight] = useState("");
  const [color, setColor] = useState("");
  const [message, setMessage] = useState("");

  // Log selected location to debug
  useEffect(() => {
    console.log("Selected Location:", selectedLocation);
  }, [selectedLocation]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLocation) {
      alert("❌ Please select a location first.");
      return;
    }

    const newBuilding = {
      name: buildingName,
      height: height,
      color: color,
      lat: selectedLocation.lat,
      lon: selectedLocation.lon,
      osm_id: selectedLocation.osm_id || Math.floor(Math.random() * 100000)  // Generate if missing
    };

    console.log("📌 Submitting new building:", newBuilding);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/posts/buildings/add/",
        newBuilding,
        {
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          }
        }
      );

      if (response.status === 201) {
        setMessage("✅ Building added successfully!");
        onBuildingAdded(newBuilding);

        // Clear input fields
        setBuildingName("");
        setHeight("");
        setColor("");

        // Remove the location from available locations
        onLocationRemoved(selectedLocation);

        // Hide success message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("❌ Error adding building:", error.response ? error.response.data : error.message);
      setMessage("❌ Failed to add building. Check console for details.");
    }
  };

   return (
    <div>
      <form onSubmit={handleSubmit} className="form-container">
        <table>
          <tbody>
            <tr>
              <td>
                <input
                  type="text"
                  placeholder="Building Name"
                  value={buildingName}
                  onChange={(e) => setBuildingName(e.target.value)}
                  style={{ width: "100%", padding: "10px" }}
                />
              </td>
              <td>
                <input
                  type="text"
                  placeholder="Height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  style={{ width: "100%", padding: "10px" }}
                />
              </td>
              <td>
                <input
                  type="text"
                  placeholder="Color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  style={{ width: "100%", padding: "10px" }}
                />
              </td>
              <td>
                <button type="submit" style={{ width: "100%", padding: "10px" }}>Add Building</button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddBuilding;