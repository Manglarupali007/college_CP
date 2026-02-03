import React, { useState, useEffect } from "react";
import { ticketAPI, departmentAPI, staffAPI, analyticsAPI } from "../services/api";
import "./Dashboard.css";

export default function AdminDashboard({ user }) {
  const [tickets, setTickets] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [analytics, setAnalytics] = useState({
    totalTickets: 0,
    resolvedTickets: 0,
    avgResolutionTime: 0,
    topDepartments: [],
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [ticketsRes, deptsRes, staffRes, analyticsRes] = await Promise.all([
        ticketAPI.getAll(),
        departmentAPI.getAll(),
        staffAPI.getAll(),
        analyticsAPI.getDashboardStats(),
      ]);

      if (ticketsRes.success) setTickets(ticketsRes.data || []);
      if (deptsRes.success) setDepartments(deptsRes.data || []);
      if (staffRes.success) setStaff(staffRes.data || []);
      if (analyticsRes.success) setAnalytics(analyticsRes.data || {});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderOverview = () => (
    <div>
      <h2>📈 Dashboard Overview</h2>
      <div className="stats-grid" style={{ marginTop: "20px" }}>
        <div className="stat-card">
          <div className="stat-number">{analytics.totalTickets || 0}</div>
          <div className="stat-label">Total Tickets</div>
        </div>
        <div className="stat-card stat-resolved">
          <div className="stat-number">{analytics.resolvedTickets || 0}</div>
          <div className="stat-label">Resolved</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{departments.length}</div>
          <div className="stat-label">Departments</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{staff.length}</div>
          <div className="stat-label">Staff Members</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: "30px" }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Departments</h3>
          </div>
          {departments.length > 0 ? (
            <div className="list">
              {departments.map((dept) => (
                <div key={dept._id} className="list-item">
                  <div className="list-item-content">
                    <h4>{dept.name}</h4>
                    <p>{dept.email}</p>
                  </div>
                  <span className="badge badge-primary">{dept.staffCount || 0} staff</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No departments yet</p>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Tickets</h3>
          </div>
          {tickets.slice(0, 5).length > 0 ? (
            <div className="list">
              {tickets.slice(0, 5).map((ticket) => (
                <div key={ticket._id} className="list-item">
                  <div className="list-item-content">
                    <h4>{ticket.title}</h4>
                    <p>{ticket.category}</p>
                  </div>
                  <span className={`badge badge-${ticket.status}`}>
                    {ticket.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No tickets yet</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderDepartments = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>🏢 Departments</h2>
        <button className="btn btn-primary">➕ Add Department</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Department Name</th>
              <th>Email</th>
              <th>Staff Count</th>
              <th>Tickets</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept._id}>
                <td>{dept.name}</td>
                <td>{dept.email}</td>
                <td>{dept.staffCount || 0}</td>
                <td>{tickets.filter((t) => t.department === dept._id).length}</td>
                <td>
                  <button className="btn btn-small btn-secondary">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderStaff = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>👥 Staff Members</h2>
        <button className="btn btn-primary">➕ Add Staff</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Assigned Tickets</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member._id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.department}</td>
                <td>{member.assignedTickets || 0}</td>
                <td>
                  <span className="badge badge-success">Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div>
      <h2>📊 Reports & Analytics</h2>
      <div className="grid grid-2" style={{ marginTop: "20px" }}>
        <div className="card">
          <h3 className="card-title">Ticket Statistics</h3>
          <div className="stat-item">
            <span>Total Tickets:</span>
            <strong>{analytics.totalTickets}</strong>
          </div>
          <div className="stat-item">
            <span>Resolved:</span>
            <strong>{analytics.resolvedTickets}</strong>
          </div>
          <div className="stat-item">
            <span>Resolution Rate:</span>
            <strong>
              {analytics.totalTickets > 0
                ? ((analytics.resolvedTickets / analytics.totalTickets) * 100).toFixed(1)
                : 0}
              %
            </strong>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Performance</h3>
          <div className="stat-item">
            <span>Avg Resolution Time:</span>
            <strong>{analytics.avgResolutionTime || "N/A"}</strong>
          </div>
          <div className="stat-item">
            <span>Active Tickets:</span>
            <strong>
              {tickets.filter((t) => t.status !== "resolved").length}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return <div className="flex-center"><div className="spinner"></div></div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>👨‍💻 Admin Dashboard</h1>
          <p>System management and analytics</p>
        </div>
      </div>

      <div className="admin-tabs">
        {[
          { id: "overview", label: "Overview", icon: "📈" },
          { id: "departments", label: "Departments", icon: "🏢" },
          { id: "staff", label: "Staff", icon: "👥" },
          { id: "reports", label: "Reports", icon: "📊" },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`admin-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div className="admin-content">
        {activeTab === "overview" && renderOverview()}
        {activeTab === "departments" && renderDepartments()}
        {activeTab === "staff" && renderStaff()}
        {activeTab === "reports" && renderReports()}
      </div>
    </div>
  );
}
