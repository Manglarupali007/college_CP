const API_URL = "http://localhost:5000/api";

// Auth APIs
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getMe: async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};

// Ticket APIs
export const ticketAPI = {
  create: async (ticketData) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(ticketData),
    });
    return response.json();
  },

  getAll: async (filters = {}) => {
    const token = localStorage.getItem("token");
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_URL}/tickets?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  getById: async (id) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  update: async (id, data) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  delete: async (id) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};

// Comment APIs
export const commentAPI = {
  create: async (ticketId, text) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets/${ticketId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });
    return response.json();
  },

  getByTicket: async (ticketId) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/tickets/${ticketId}/comments`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};

// Department APIs
export const departmentAPI = {
  getAll: async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/departments`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  create: async (data) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/departments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// Staff APIs
export const staffAPI = {
  getAll: async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/staff`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  assign: async (staffId, ticketId) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/staff/${staffId}/assign`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ticketId }),
    });
    return response.json();
  },
};

// Analytics APIs
export const analyticsAPI = {
  getDashboardStats: async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/analytics/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },

  getTicketsByStatus: async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/analytics/tickets-by-status`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.json();
  },
};
