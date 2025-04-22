import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css"; // Create a CSS file for styles

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="navbar">H-12 Sector Dashboard</div>
      <div className="container">
        <h1>H-12 Sector</h1>
        <p>Manage and design buildings efficiently within the H-12 Sector.</p>
        <div className="button-container">
          <Link to="/add-building" className="btn">Add a Building</Link>
          <Link to="/select-building" className="btn secondary-btn">Select a Building</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;