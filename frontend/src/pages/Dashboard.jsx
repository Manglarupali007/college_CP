import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { authAPI } from "../services/api";
import StudentDashboard from "../components/StudentDashboard";
import StaffDashboard from "../components/StaffDashboard";
import AdminDashboard from "../components/AdminDashboard";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/");
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    authAPI.logout();
    
    navigate("/");
  };

  if (loading) {
    return <div className="flex-center" style={{ height: "100vh" }}>
      <div className="spinner"></div>
    </div>;
  }

  return (
    <div className="app">
      <div className="app-content">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="main-content">
          {user?.role === "student" && <StudentDashboard user={user} />}
          {user?.role === "staff" && <StaffDashboard user={user} />}
          {user?.role === "admin" && <AdminDashboard user={user} />}
        </div>
      </div>
    </div>
  );
}
