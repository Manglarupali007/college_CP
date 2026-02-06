import React, { useState, useEffect } from "react";
import { ticketAPI, commentAPI } from "../services/api";
import "./TicketDetail.css";

export default function TicketDetail({ ticket, onUpdate, isStaff }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(ticket.status);
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [ticket._id]);

  const fetchComments = async () => {
    try {
      const result = await commentAPI.getByTicket(ticket._id);
      if (result.success) {
        setComments(result.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const result = await commentAPI.create(ticket._id, newComment);
      if (result.success) {
        setNewComment("");
        fetchComments();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (newStatus === status) return;

    try {
      const result = await ticketAPI.update(ticket._id, {
        status: newStatus,
      });
      if (result.success) {
        setStatus(newStatus);
        onUpdate();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUploadAttachment = async (e) => {
    e.preventDefault();
    if (!attachmentFile) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", attachmentFile);
      
      const response = await fetch(
        `http://localhost:5000/api/tickets/${ticket._id}/upload`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          },
          body: formData
        }
      );

      const result = await response.json();
      if (result.success) {
        setAttachmentFile(null);
        onUpdate();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="ticket-detail">
      <div className="detail-header">
        <div>
          <h2>{ticket.title}</h2>
          <p className="ticket-id">Ticket ID: #{ticket._id.slice(-6)}</p>
        </div>
        <button className="btn btn-secondary">× Close</button>
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <h3>Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <label>Status</label>
              {isStaff ? (
                <select
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="status-select"
                >
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                </select>
              ) : (
                <span className={`status-badge status-${ticket.status}`}>
                  {ticket.status}
                </span>
              )}
            </div>

            <div className="info-item">
              <label>Priority</label>
              <span className="badge badge-info">{ticket.priority}</span>
            </div>

            <div className="info-item">
              <label>Category</label>
              <span>{ticket.category}</span>
            </div>

            <div className="info-item">
              <label>Created</label>
              <span>{new Date(ticket.createdAt).toLocaleString()}</span>
            </div>

            {isStaff && (
              <div className="info-item">
                <label>Student</label>
                <span>{ticket.studentName}</span>
              </div>
            )}
          </div>
        </div>

        <div className="detail-section">
          <h3>Description</h3>
          <p className="description-text">{ticket.description}</p>
        </div>

        {ticket.attachments && ticket.attachments.length > 0 && (
          <div className="detail-section">
            <h3>📎 Attachments ({ticket.attachments.length})</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "15px", marginBottom: "15px" }}>
              {ticket.attachments.map((attachment) => (
                <a
                  key={attachment._id}
                  href={`http://localhost:5000${attachment.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    padding: "10px",
                    border: "2px solid var(--primary)",
                    borderRadius: "8px",
                    textDecoration: "none",
                    color: "var(--primary)",
                    transition: "all 0.3s ease",
                    backgroundColor: "#f9fafb"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--primary)";
                    e.currentTarget.style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#f9fafb";
                    e.currentTarget.style.color = "var(--primary)";
                  }}
                >
                  <img
                    src={`http://localhost:5000${attachment.url}`}
                    alt="attachment"
                    style={{
                      width: "100%",
                      height: "120px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      marginBottom: "8px"
                    }}
                  />
                  <span style={{ fontSize: "11px", textAlign: "center", wordBreak: "break-word" }}>
                    {attachment.originalName.substring(0, 15)}...
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="detail-section">
          <h3>📎 Add Attachment (Optional)</h3>
          <form onSubmit={handleUploadAttachment} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAttachmentFile(e.target.files[0])}
              style={{
                flex: 1,
                padding: "10px",
                border: "2px dashed var(--primary)",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: "#f9fafb"
              }}
            />
            <button
              type="submit"
              disabled={!attachmentFile || uploading}
              className="btn btn-primary"
              style={{ whiteSpace: "nowrap" }}
            >
              {uploading ? "Uploading..." : "Upload"}
            </button>
          </form>
          {attachmentFile && <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "var(--primary)" }}>✓ {attachmentFile.name}</p>}
        </div>

        <div className="detail-section">
          <h3>Comments & Updates ({comments.length})</h3>

          <div className="comments-list">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment._id} className="comment">
                  <div className="comment-header">
                    <strong>{comment.authorName}</strong>
                    <small>{new Date(comment.createdAt).toLocaleString()}</small>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No comments yet</p>
            )}
          </div>

          <form onSubmit={handleAddComment} className="comment-form">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows="3"
            />
            <button
              type="submit"
              className="btn btn-primary btn-small"
              disabled={loading || !newComment.trim()}
            >
              {loading ? "Posting..." : "Post Comment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
