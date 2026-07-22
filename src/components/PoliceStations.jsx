import { useEffect, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

// ----------------------------
// Police Marker Icon
// ----------------------------

const policeIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -35],
});

// ----------------------------
// Police Stations Component
// ----------------------------

function PoliceStations({ position }) {

  const [stations, setStations] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ----------------------------
  // Fetch Nearby Police Stations
  // ----------------------------

  const fetchPoliceStations = async () => {

    try {

      const query = `
      [out:json];
      (
        node["amenity"="police"](around:5000,${position[0]},${position[1]});
      );
      out;
      `;

      const response = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
          method: "POST",
          body: query,
        }
      );

      const data = await response.json();

      console.log("Police API:", data);

      if (data.elements) {
        setStations(data.elements);
      }

      setLoading(false);

    } catch (err) {

      console.error(err);

      setError("Unable to load police stations.");

      setLoading(false);

    }

  };

  useEffect(() => {

    if (position) {
      fetchPoliceStations();
    }

  }, [position]);

  if (loading) return null;

  if (error) {
    console.log(error);
    return null;
  }

  return (
    <>
    {stations.map((station) => {

      const latitude = station.lat;
      const longitude = station.lon;

      const name =
        station.tags?.name || "Police Station";

      const address =
        station.tags?.["addr:full"] ||
        station.tags?.["addr:street"] ||
        station.tags?.["addr:city"] ||
        "Address Not Available";

      const phone =
        station.tags?.phone ||
        station.tags?.["contact:phone"] ||
        "Not Available";

      return (
        <Marker
          key={station.id}
          position={[latitude, longitude]}
          icon={policeIcon}
        >
          <Popup>

            <div
              style={{
                minWidth: "240px",
                fontFamily: "Poppins, sans-serif",
              }}
            >

              <h3
                style={{
                  color: "#2563eb",
                  marginBottom: "10px",
                }}
              >
                👮 {name}
              </h3>

              <p>
                <strong>📍 Address:</strong>
                <br />
                {address}
              </p>

              <p>
                <strong>📞 Phone:</strong>
                <br />
                {phone}
              </p>

              <button
                style={{
                  width: "100%",
                  marginTop: "12px",
                  padding: "10px",
                  background: "#2563eb",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
                onClick={() =>
                  window.open(
                    `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
                    "_blank"
                  )
                }
              >
                🧭 Get Directions
              </button>

            </div>

          </Popup>

        </Marker>
      );

    })}
  </>
);
}

export default PoliceStations;