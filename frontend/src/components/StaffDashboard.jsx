import React, { useState, useEffect } from "react";
import { ticketAPI } from "../services/api";
import TicketDetail from "./TicketDetail";
import "./Dashboard.css";

export default function StaffDashboard({ user }) {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("open");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [stats, setStats] = useState({
    assigned: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    fetchTickets();
  }, [statusFilter, priorityFilter]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const result = await ticketAPI.getAll({
        status: statusFilter,
        department: user.department,
      });
      if (result.success) {
        setTickets(result.data || []);
        updateStats(result.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Filter tickets by priority
  const getFilteredTickets = () => {
    if (priorityFilter === "all") {
      return tickets;
    }
    return tickets.filter(t => t.priority && t.priority.toLowerCase() === priorityFilter.toLowerCase());
  };

  const filteredTickets = getFilteredTickets();

  const updateStats = (ticketList) => {
    setStats({
      assigned: ticketList.length,
      open: ticketList.filter((t) => t.status === "open").length,
      inProgress: ticketList.filter((t) => t.status === "in-progress").length,
      resolved: ticketList.filter((t) => t.status === "resolved").length,
    });
  };

  const handleTicketUpdate = () => {
    fetchTickets();
    setSelectedTicket(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>👨‍💼 Support Tickets</h1>
          <p>Manage tickets for {user.department} department</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.assigned}</div>
          <div className="stat-label">Assigned to Me</div>
        </div>
        <div className="stat-card stat-open">
          <div className="stat-number">{stats.open}</div>
          <div className="stat-label">Open</div>
        </div>
        <div className="stat-card stat-progress">
          <div className="stat-number">{stats.inProgress}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card stat-resolved">
          <div className="stat-number">{stats.resolved}</div>
          <div className="stat-label">Resolved</div>
        </div>
      </div>

      <div className="filter-tabs">
        {["open", "in-progress", "resolved"].map((status) => (
          <button
            key={status}
            className={`filter-tab ${statusFilter === status ? "active" : ""}`}
            onClick={() => setStatusFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "25px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: "600", color: "var(--gray-700)", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Filter by Priority:
        </h3>
        <div className="filter-tabs">
          {["all", "low", "medium", "high"].map((priority) => (
            <button
              key={priority}
              className={`filter-tab ${priorityFilter === priority ? "active" : ""}`}
              onClick={() => setPriorityFilter(priority)}
              style={{
                backgroundColor: 
                  priorityFilter === priority 
                    ? priority === "low" 
                      ? "#10b981" 
                      : priority === "medium" 
                      ? "#f59e0b"
                      : priority === "high"
                      ? "#ef4444"
                      : "var(--primary)"
                    : "white",
                color: priorityFilter === priority ? "white" : "var(--gray-600)",
                borderColor:
                  priority === "low"
                    ? "#10b981"
                    : priority === "medium"
                    ? "#f59e0b"
                    : priority === "high"
                    ? "#ef4444"
                    : "var(--gray-200)"
              }}
            >
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="ticket-list-section">
          {loading ? (
            <div className="flex-center">
              <div className="spinner"></div>
            </div>
          ) : filteredTickets.length > 0 ? (
            <div className="ticket-list">
              {filteredTickets.map((ticket) => (
                <div
                  key={ticket._id}
                  className={`ticket-item ${selectedTicket?._id === ticket._id ? "selected" : ""}`}
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <div className="ticket-header">
                    <h4>{ticket.title}</h4>
                    <span className={`badge badge-${ticket.priority}`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="ticket-id">#{ticket._id.slice(-6)}</p>
                  <p className="ticket-student">From: {ticket.studentName}</p>
                  <div className="ticket-footer">
                    <span className={`status-badge status-${ticket.status}`}>
                      {ticket.status}
                    </span>
                    <span className="ticket-date">
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">✅</div>
              <div className="empty-state-text">No tickets matching filters</div>
            </div>
          )}
        </div>

        {selectedTicket && (
          <div className="ticket-detail-section">
            <TicketDetail
              ticket={selectedTicket}
              onUpdate={handleTicketUpdate}
              isStaff={true}
              onClose={() => setSelectedTicket(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
