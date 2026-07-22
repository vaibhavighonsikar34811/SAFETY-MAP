import "./QuickActions.css";
import { useNavigate } from "react-router-dom";

import {
  FaMapMarkedAlt,
  FaExclamationTriangle,
  FaBuilding,
  FaPhoneAlt,
} from "react-icons/fa";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="quick-actions">

      {/* Safe Route */}
      <div
        className="action-card"
        onClick={() => navigate("/map")}
      >
        <FaMapMarkedAlt className="action-icon" />

        <h3>Safe Route Map</h3>

        <p>
          Find the safest route using your live location.
        </p>
      </div>

      {/* Report Incident */}
      <div
        className="action-card"
        onClick={() => navigate("/report")}
      >
        <FaExclamationTriangle className="action-icon" />

        <h3>Report Incident</h3>

        <p>
          Report unsafe activities with photos.
        </p>
      </div>

      {/* Police Stations */}
      <div
        className="action-card"
        onClick={() => navigate("/map")}
      >
        <FaBuilding className="action-icon" />

        <h3>Police Stations</h3>

        <p>
          View nearby police stations on the live map.
        </p>
      </div>

      {/* Emergency Contacts */}
      <div
        className="action-card"
        onClick={() => navigate("/contacts")}
      >
        <FaPhoneAlt className="action-icon" />

        <h3>Emergency Contacts</h3>

        <p>
          Call your trusted contacts instantly.
        </p>
      </div>

    </div>
  );
}

export default QuickActions;