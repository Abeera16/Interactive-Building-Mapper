import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = ({ availableLocations, onLocationSelect }) => {
  const handleMarkerClick = (location) => {
    console.log("Clicked location:", location);
    onLocationSelect(location);
  };

  return (
    <MapContainer center={[33.641, 72.998]} zoom={16} style={{ height: "70vh", width: "100vw" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {availableLocations.map((loc, index) => (
        <Marker
          key={index}
          position={[loc.lat, loc.lon]}
          eventHandlers={{ click: () => handleMarkerClick(loc) }} // Handle click
        >
          <Popup>
            <b>Available Location</b> <br />
            Latitude: {loc.lat} <br />
            Longitude: {loc.lon}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;
