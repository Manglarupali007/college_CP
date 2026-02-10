import React, { useState, useEffect } from "react";
import { ticketAPI, departmentAPI } from "../services/api";
import TicketList from "./TicketList";
import TicketForm from "./TicketForm";
import TicketDetail from "./TicketDetail";
import "./Dashboard.css";

export default function StudentDashboard({ user }) {
  const [tickets, setTickets] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    fetchTickets();
    fetchDepartments();
  }, [filter]);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const filters = filter !== "all" ? { status: filter } : {};
      const result = await ticketAPI.getAll(filters);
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

  const fetchDepartments = async () => {
    try {
      const result = await departmentAPI.getAll();
      if (result.success) {
        setDepartments(result.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateStats = (ticketList) => {
    setStats({
      total: ticketList.length,
      open: ticketList.filter((t) => t.status === "open").length,
      inProgress: ticketList.filter((t) => t.status === "in-progress").length,
      resolved: ticketList.filter((t) => t.status === "resolved").length,
    });
  };

  const handleTicketCreated = () => {
    setShowForm(false);
    fetchTickets();
  };

  const handleTicketUpdate = () => {
    fetchTickets();
    setSelectedTicket(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>📊 My Tickets</h1>
          <p>Track and manage your support requests</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "❌ Cancel" : "➕ Create New Ticket"}
        </button>
      </div>

      {showForm && (
        <div className="card mb-4">
          <h3 className="card-title">Create New Ticket</h3>
          <TicketForm
            departments={departments}
            onSuccess={handleTicketCreated}
          />
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Tickets</div>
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
        {["all", "open", "in-progress", "resolved"].map((status) => (
          <button
            key={status}
            className={`filter-tab ${filter === status ? "active" : ""}`}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ")}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex-center">
          <div className="spinner"></div>
        </div>
      ) : tickets.length > 0 ? (
        <div className="dashboard-grid">
          <div className="ticket-list-section">
            <TicketList tickets={tickets} onRefresh={fetchTickets} onSelectTicket={setSelectedTicket} />
          </div>
          {selectedTicket && (
            <div className="ticket-detail-section">
              <TicketDetail
                ticket={selectedTicket}
                onUpdate={handleTicketUpdate}
                isStaff={false}
                onClose={() => setSelectedTicket(null)}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <div className="empty-state-text">No tickets found</div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Create your first ticket
          </button>
        </div>
      )}
    </div>
  );
}
