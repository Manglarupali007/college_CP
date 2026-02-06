import React, { useState } from "react";
import { ticketAPI } from "../services/api";

export default function TicketForm({ departments, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "Sample Issue - Please replace with your problem",
    description: "Describe your issue in detail here. This is a demo ticket.",
    category: "other",
    priority: "medium",
    department: departments.length > 0 ? departments[0]._id : "",
  });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title || !formData.description || !formData.department) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const result = await ticketAPI.create(formData);
      if (result.success) {
        // Upload file if selected
        if (file) {
          const uploadFormData = new FormData();
          uploadFormData.append("file", file);
          await fetch(`http://localhost:5000/api/tickets/${result.data._id}/upload`, {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: uploadFormData
          });
        }
        onSuccess();
        setFormData({
          title: "Sample Issue - Please replace with your problem",
          description: "Describe your issue in detail here. This is a demo ticket.",
          category: "other",
          priority: "medium",
          department: formData.department,
        });
        setFile(null);
      } else {
        setError(result.message || "Failed to create ticket");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">⚠️ {error}</div>}

      <div className="grid grid-2">
        <div className="form-group">
          <label>Ticket Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief title of your issue"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Department *</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select a department</option>
            {departments.map((dept) => (
              <option key={dept._id} value={dept._id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select category</option>
            <option value="fees">Fees Issue</option>
            <option value="hostel">Hostel Issue</option>
            <option value="exam">Exam Form</option>
            <option value="certificate">Bonafide/Certificates</option>
            <option value="it">IT/Library Problem</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select name="priority" value={formData.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your issue in detail..."
          maxLength={1000}
        />
      </div>

      <div className="form-group">
        <label>📎 Attach Image (Optional)</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          style={{
            padding: "10px",
            border: "2px dashed var(--primary)",
            borderRadius: "8px",
            cursor: "pointer",
            backgroundColor: "#f9fafb",
            transition: "all 0.3s ease"
          }}
        />
        {file && <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "var(--primary)" }}>✓ {file.name} selected</p>}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Creating..." : "Create Ticket"}
        </button>
      </div>
    </form>
  );
}
