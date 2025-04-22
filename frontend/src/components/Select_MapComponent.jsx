import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = ({ buildings }) => {
  return (
    <MapContainer center={[33.641, 72.998]} zoom={16} style={{ height: "55vh", width: "100vw" }}>
      <TileLayer 
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" 
      />
      {buildings.map((b, index) => (
        <Marker key={index} position={[b.lat, b.lon]}>
          <Popup>
            <b>Name:</b> {b.name || "Unknown"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;