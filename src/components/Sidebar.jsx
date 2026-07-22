import "./Sidebar.css";

import {
  FaHome,
  FaMapMarkedAlt,
  FaBell,
  FaShieldAlt,
  FaUpload,
  FaChartBar,
  FaCog
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        <FaShieldAlt />
        <span>SheShield</span>
      </div>

      <ul>

        <li>
          <FaHome />
          Dashboard
        </li>

        <li>
          <FaBell />
          Report Incident
        </li>

        <li>
          <FaMapMarkedAlt />
          Safety Map
        </li>

        <li>
          <FaChartBar />
          Analytics
        </li>

        <li>
          <FaUpload />
          Upload Evidence
        </li>

        <li>
          <FaCog />
          Settings
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;