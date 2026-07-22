import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import SafetyMap from "./pages/SafetyMap";
import ReportIncident from "./pages/ReportIncident";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/map" element={<SafetyMap />} />
      <Route path="/report" element={<ReportIncident />} />
       
    </Routes>
  );
}

export default App;