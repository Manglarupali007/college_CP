import React from "react";
import "./TicketList.css";

export default function TicketList({ tickets, onRefresh, onSelectTicket }) {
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
              <button className="btn btn-small btn-primary" onClick={() => onSelectTicket && onSelectTicket(ticket)}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
