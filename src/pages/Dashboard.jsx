import "./Dashboard.css";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import SOSButton from "../components/SOSButton";
import QuickActions from "../components/QuickActions";
import BottomNavigation from "../components/BottomNavigation";

import {
  FaMapMarkerAlt,
  FaShieldAlt,
  FaBuilding,
  FaCloudSun,
} from "react-icons/fa";

function Dashboard() {
  return (
    <div className="dashboard-page">

      <Navbar />

      <div className="dashboard-container">

        {/* Header */}
        <div className="dashboard-header fade-in">

          <div>
            <h1>Good Evening, Vaibhavi 👋</h1>
            <p>Stay alert. Stay connected. Stay safe.</p>
          </div>

        </div>

        {/* Stats Cards */}
        <div className="stats-grid">

          <StatsCard
            icon={<FaMapMarkerAlt />}
            title="Current Location"
            value="Pune"
            subtitle="Maharashtra"
          />

          <StatsCard
            icon={<FaShieldAlt />}
            title="Safety Score"
            value="92%"
            subtitle="Safe Area"
          />

          <StatsCard
            icon={<FaBuilding />}
            title="Nearby Police"
            value="6"
            subtitle="Stations Nearby"
          />

          <StatsCard
            icon={<FaCloudSun />}
            title="Weather"
            value="28°C"
            subtitle="Clear Sky"
          />

        </div>

        {/* SOS Section */}
        <div className="sos-section">

          <div className="sos-card">

            <h2>🚨 Emergency Assistance</h2>

            <p>
              Tap the SOS button below to instantly alert your emergency contacts
              and nearby authorities.
            </p>

            <SOSButton />

          </div>

        </div>

        {/* Quick Actions */}
        <div className="section">

          <h2>Quick Actions</h2>

          <QuickActions />

        </div>

        {/* Recent Alerts */}
        <div className="section">

          <h2>Recent Alerts</h2>

          <div className="alerts">

            <div className="alert-card">
              <div>
                🚨 Incident reported near FC Road
              </div>

              <span>2 mins ago</span>
            </div>

            <div className="alert-card">
              <div>
                👮 Police patrolling increased in Hinjewadi
              </div>

              <span>10 mins ago</span>
            </div>

            <div className="alert-card">
              <div>
                🌧 Heavy rainfall reported in Kothrud
              </div>

              <span>30 mins ago</span>
            </div>

          </div>

        </div>

        {/* Emergency Contacts */}
        <div className="section">

          <h2>Emergency Contacts</h2>

          <div className="contacts">

            <div className="contact-card">
              <h3>🚓 Police</h3>
              <h2>100</h2>
              <small>24×7 Emergency</small>
            </div>

            <div className="contact-card">
              <h3>🚑 Ambulance</h3>
              <h2>108</h2>
              <small>Medical Emergency</small>
            </div>

            <div className="contact-card">
              <h3>👩 Women Helpline</h3>
              <h2>1091</h2>
              <small>Immediate Support</small>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="footer">
          <h4>Women Safety App</h4>
          <p>Stay Safe • Stay Connected • Stay Empowered</p>
        </div>

      </div>

      <BottomNavigation />

    </div>
  );
}

export default Dashboard;