import PoliceStations from "../components/PoliceStations";
import RoutingMachine from "../components/RoutingMachine";
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./SafetyMap.css";

import { supabase } from "../supabase/client";

// Fix Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Auto move map
function ChangeMapView({ center,destination }) {

  const map = useMap();

  useEffect(() => {
    if (destination) {
      const bounds = L.latLngBounds([center, destination]);
      map.fitBounds(bounds, {
        padding: [60, 60],
      });
    } else {

    map.flyTo(center, 18, {
      animate: true,
      duration: 2,
    });
  }
  }, [center,destination, map]);

  return null;
}

function SafetyMap() {

  const [position, setPosition] = useState([18.5204, 73.8567]);

  const [loading, setLoading] = useState(true);

  const [incidents, setIncidents] = useState([]);

  const [destination, setDestination] = useState("");

  const [destinationPosition, setDestinationPosition] = useState(null);

  // --------------------
  // Current Location
  // --------------------

  const getCurrentLocation = () => {

    navigator.geolocation.getCurrentPosition(

      (location) => {

        const newPosition = [
          location.coords.latitude,
          location.coords.longitude,
        ];

        setPosition(newPosition);

        setLoading(false);

      },

      (error) => {

        console.log(error);

        alert("Please allow location permission.");

        setLoading(false);

      }

    );

  };

  // --------------------
  // Search Destination
  // --------------------

  const searchLocation = async () => {

    if (!destination.trim()) {

      alert("Please enter destination");

      return;

    }

    try {

      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}`
      );

      const data = await response.json();

      if (data.length === 0) {

        alert("Location not found");

        return;

      }

      const lat = parseFloat(data[0].lat);

      const lon = parseFloat(data[0].lon);

      setDestinationPosition([lat, lon]);

    } catch (error) {

      console.log(error);

      alert("Search Failed");

    }

  };

  // --------------------
  // Load GPS
  // --------------------

  useEffect(() => {

    getCurrentLocation();

  }, []);

  // --------------------
  // Fetch Incidents
  // --------------------

  const fetchIncidents = async () => {

    const { data, error } = await supabase
      .from("incidents")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (!error) {

      setIncidents(data);

    }

  };

  useEffect(() => {

    fetchIncidents();

  }, []);

  if (loading) {

    return (

      <div className="loading-screen">

        <h1>Loading Map...</h1>

      </div>

    );

  }

  return (
    <div className="map-page">

    <div className="map-header">
      <h1>🗺 Safe Route Map</h1>
      <p>Your live location with nearby incidents</p>
    </div>

    {/* Search Box */}

    <div className="search-box">

      <input
        type="text"
        placeholder="Search destination..."
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button onClick={searchLocation}>
        Search
      </button>

    </div>

    {/* Map */}

    <div className="map-card">

      <button
        className="my-location-btn"
        onClick={getCurrentLocation}
        title="Current Location"
      >
        📍
      </button>

      <MapContainer
        center={position}
        zoom={18}
        scrollWheelZoom={true}
        className="leaflet-map"
      >

        <ChangeMapView
          center={position}
          destination={destinationPosition}
        />

        {destinationPosition && (

          <RoutingMachine
            start={position}
            end={destinationPosition}
          />

        )}

        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <PoliceStations position={position} />

        {/* Current Location */}

        <Marker position={position}>

          <Popup>

            <h3>📍 You are here</h3>

            <p>Your Live GPS Location</p>

          </Popup>

        </Marker>

        {/* Destination */}

        {destinationPosition && (

          <Marker position={destinationPosition}>

            <Popup>

              Destination

            </Popup>

          </Marker>

        )}

        {/* Safety Circle */}

        <Circle
          center={position}
          radius={250}
          pathOptions={{
            color: "#ff3b6b",
            fillColor: "#ff3b6b",
            fillOpacity: 0.25,
          }}
        />

        {/* Incident Markers */}

        {incidents.map((incident) => {

          if (
            incident.latitude == null ||
            incident.longitude == null
          ) {
            return null;
          }

          return (

            <Marker
              key={incident.id}
              position={[
                incident.latitude,
                incident.longitude,
              ]}
            >

              <Popup>

                <h3>{incident.title}</h3>

                <p>

                  <strong>Category:</strong>{" "}

                  {incident.category}

                </p>

                <p>{incident.description}</p>

                {incident.image_url && (

                  <img
                    src={incident.image_url}
                    alt="Incident"
                    width="220"
                    style={{
                      borderRadius: "10px",
                      marginTop: "10px",
                    }}
                  />

                )}

              </Popup>

            </Marker>

          );

        })}

      </MapContainer>

    </div>

    <div className="info-grid">

      <div className="info-card">

        <h2>📍 Current Location</h2>

        <p>GPS Enabled</p>

      </div>

      <div className="info-card">

        <h2>🚨 Incidents</h2>

        <p>{incidents.length}</p>

      </div>

      <div className="info-card">

        <h2>🛡 Safety</h2>

        <p>Safe Area</p>

      </div>

      <div className="info-card">

        <h2>👮 Police</h2>

        <p>Nearby</p>

      </div>

    </div>

  </div>
);
}

export default SafetyMap;