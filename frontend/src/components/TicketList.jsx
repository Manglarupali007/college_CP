import React, { useState } from "react";
import { ticketAPI } from "../services/api";
import "./TicketList.css";

export default function TicketList({ tickets, onRefresh, onSelectTicket }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "#ef4444";
      case "medium":
        return "#f59e0b";
      case "low":
        return "#10b981";
      default:
        return "#6b7280";
    }
  };

  const handleDelete = async (ticketId) => {
    try {
      const result = await ticketAPI.delete(ticketId);
      if (result.success) {
        setShowDeleteConfirm(null);
        onRefresh();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Tickets</h3>
        <button className="btn btn-small btn-secondary" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>

      <div className="ticket-list-grid">
        {tickets.map((ticket) => (
          <div key={ticket._id} className="ticket-card">
            <div className="ticket-card-header">
              <h4 className="ticket-title">{ticket.title}</h4>
              <div className="ticket-badges">
                <span
                  className="badge"
                  style={{
                    backgroundColor: getPriorityColor(ticket.priority) + "20",
                    color: getPriorityColor(ticket.priority),
                    borderLeft: `4px solid ${getPriorityColor(ticket.priority)}`,
                    paddingLeft: "8px",
                  }}
                >
                  {ticket.priority.toUpperCase()}
                </span>
              </div>
            </div>

            <p className="ticket-description">{ticket.description}</p>

            <div className="ticket-meta">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{ticket.category}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Status:</span>
                <span
                  className={`status-badge status-${ticket.status}`}
                >
                  {ticket.status}
                </span>
              </div>
            </div>

            <div className="ticket-footer">
              <small>{new Date(ticket.createdAt).toLocaleDateString()}</small>
              <div className="ticket-actions">
                <button className="btn btn-small btn-primary" onClick={() => onSelectTicket && onSelectTicket(ticket)}>
                  View
                </button>
                <button 
                  className="btn btn-small btn-danger" 
                  onClick={() => setShowDeleteConfirm(ticket._id)}
                  title="Delete ticket"
                >
                  🗑️
                </button>
              </div>
            </div>

            {/* Delete Confirmation */}
            {showDeleteConfirm === ticket._id && (
              <div className="delete-confirm-popup">
                <p>Delete this ticket?</p>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button 
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(ticket._id)}
                  >
                    Yes
                  </button>
                  <button 
                    className="btn btn-small btn-secondary"
                    onClick={() => setShowDeleteConfirm(null)}
                  >
                    No
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
