import "./Navbar.css";

import {
  FaBell,
  FaEnvelope,
  FaUserCircle
} from "react-icons/fa";

function Navbar() {
  return (
    <div className="navbar">

      <div className="navbar-left">
        <h2>Dashboard</h2>
      </div>

      <div className="navbar-center">

        <input
          type="text"
          placeholder="Search incidents..."
        />

      </div>

      <div className="navbar-right">

        <FaBell className="nav-icon" />

        <FaEnvelope className="nav-icon" />

        <div className="profile">

          <FaUserCircle
            size={40}
          />

          <div>

            <h4>Vaibhavi</h4>

            <p>Administrator</p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Navbar;