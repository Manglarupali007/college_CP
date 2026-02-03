import React, { useState } from "react";
import { ticketAPI } from "../services/api";

export default function TicketForm({ departments, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "medium",
    department: "",
  });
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
        onSuccess();
        setFormData({
          title: "",
          description: "",
          category: "",
          priority: "medium",
          department: "",
        });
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

      <div style={{ display: "flex", gap: "10px" }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Creating..." : "Create Ticket"}
        </button>
      </div>
    </form>
  );
}
