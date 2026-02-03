# 💻 Code Examples & Developer Guide

## Frontend Code Patterns

### 1. Creating a New Component

```jsx
import React, { useState, useEffect } from "react";
import { ticketAPI } from "../services/api";
import "./MyComponent.css";

export default function MyComponent() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await ticketAPI.getAll();
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.message || "Failed to fetch data");
      }
    } catch (err) {
      setError("Network error. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex-center"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      {error && <div className="alert alert-danger">⚠️ {error}</div>}
      {/* Your component JSX here */}
    </div>
  );
}
```

### 2. Form Component with Validation

```jsx
import React, { useState } from "react";
import { ticketAPI } from "../services/api";

export default function FormComponent({ onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!formData.email.includes("@")) {
      newErrors.email = "Valid email is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const result = await ticketAPI.create(formData);
      if (result.success) {
        onSuccess();
        setFormData({ title: "", email: "" });
      }
    } catch (err) {
      setErrors({ submit: "Failed to submit form" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {errors.submit && (
        <div className="alert alert-danger">{errors.submit}</div>
      )}

      <div className={`form-group ${errors.title ? "error" : ""}`}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter title"
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className={`form-group ${errors.email ? "error" : ""}`}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <span className="form-error">{errors.email}</span>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
```

### 3. Using React Router for Navigation

```jsx
// App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
        }
      />
    </Routes>
  );
}

export default App;
```

### 4. Custom Hook for API Calls

```jsx
// hooks/useFetch.js
import { useState, useEffect } from "react";

export function useFetch(apiCall, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await apiCall();
        if (result.success) {
          setData(result.data);
        } else {
          setError(result.message || "Error fetching data");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, dependencies);

  return { data, loading, error };
}

// Usage in component:
const { data: tickets, loading } = useFetch(() => ticketAPI.getAll());
```

### 5. Styling Best Practices

```css
/* Use CSS Variables */
:root {
  --primary: #4f46e5;
  --success: #10b981;
  --spacing-unit: 4px;
}

/* Mobile-first approach */
.component {
  padding: var(--spacing-unit) * 3;
}

/* Media queries for larger screens */
@media (min-width: 768px) {
  .component {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}

/* BEM Naming Convention */
.ticket-card {
  background: white;
}

.ticket-card__header {
  border-bottom: 1px solid var(--gray-200);
}

.ticket-card__title {
  font-size: 18px;
  font-weight: 600;
}

.ticket-card--selected {
  background: var(--primary-light);
}
```

---

## Backend API Implementation Examples

### 1. User Registration Endpoint

```javascript
// backend/routes/auth.js
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "student",
    });

    await user.save();

    // Generate token
    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET);

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      message: "Registration successful",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: err.message,
    });
  }
});
```

### 2. Create Ticket Endpoint

```javascript
// backend/routes/tickets.js
router.post("/", authenticate, async (req, res) => {
  try {
    const { title, description, category, priority, department } = req.body;
    const studentId = req.user.userId;

    // Validate
    if (!title || !description || !department) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    // Create ticket
    const ticket = new Ticket({
      title,
      description,
      category,
      priority: priority || "medium",
      status: "open",
      studentId,
      department,
      studentName: req.user.name,
    });

    await ticket.save();

    res.status(201).json({
      success: true,
      data: ticket,
      message: "Ticket created successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to create ticket",
      error: err.message,
    });
  }
});
```

### 3. Update Ticket Status Endpoint

```javascript
// backend/routes/tickets.js
router.put("/:id", authenticate, async (req, res) => {
  try {
    const { status, assignedTo } = req.body;
    const ticketId = req.params.id;

    // Validate status
    const validStatuses = ["open", "in-progress", "resolved"];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    // Update ticket
    const ticket = await Ticket.findByIdAndUpdate(
      ticketId,
      {
        $set: {
          ...(status && { status }),
          ...(assignedTo && { assignedTo }),
          updatedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.json({
      success: true,
      data: ticket,
      message: "Ticket updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to update ticket",
      error: err.message,
    });
  }
});
```

### 4. Get All Tickets with Filters

```javascript
// backend/routes/tickets.js
router.get("/", authenticate, async (req, res) => {
  try {
    const { status, department, category, priority } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    // Build filter
    let filter = {};

    // Role-based filtering
    if (userRole === "student") {
      filter.studentId = userId;
    } else if (userRole === "staff") {
      filter.department = req.user.department;
    }

    // Apply additional filters
    if (status) filter.status = status;
    if (department) filter.department = department;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    // Get tickets
    const tickets = await Ticket.find(filter)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      data: tickets,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
      error: err.message,
    });
  }
});
```

### 5. Add Comment to Ticket

```javascript
// backend/routes/comments.js
router.post("/:ticketId/comment", authenticate, async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { text } = req.body;
    const userId = req.user.userId;

    // Validate
    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Comment cannot be empty",
      });
    }

    // Create comment
    const comment = new Comment({
      ticketId,
      authorId: userId,
      authorName: req.user.name,
      text,
    });

    await comment.save();

    // Update ticket's updatedAt
    await Ticket.findByIdAndUpdate(ticketId, {
      updatedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      data: comment,
      message: "Comment added successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to add comment",
      error: err.message,
    });
  }
});
```

---

## Common Patterns & Best Practices

### 1. Error Handling Pattern

```javascript
// Frontend
const handleAction = async () => {
  setError("");
  setLoading(true);
  try {
    const result = await api.someCall();
    if (!result.success) {
      setError(result.message);
      return;
    }
    // Handle success
  } catch (err) {
    setError("Network error. Please try again.");
    console.error(err);
  } finally {
    setLoading(false);
  }
};
```

### 2. Authentication Check Pattern

```javascript
// frontend/hooks/useAuth.js
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  return { user, loading, isAuthenticated: !!user };
}
```

### 3. Filter & Search Pattern

```javascript
const [filters, setFilters] = useState({
  status: "all",
  priority: "all",
  search: "",
});

const filteredTickets = tickets.filter((ticket) => {
  const statusMatch = filters.status === "all" || ticket.status === filters.status;
  const priorityMatch = filters.priority === "all" || ticket.priority === filters.priority;
  const searchMatch = ticket.title.toLowerCase().includes(filters.search.toLowerCase());

  return statusMatch && priorityMatch && searchMatch;
});
```

### 4. Pagination Pattern

```javascript
const [page, setPage] = useState(1);
const itemsPerPage = 10;

const startIndex = (page - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;
const paginatedItems = items.slice(startIndex, endIndex);

const totalPages = Math.ceil(items.length / itemsPerPage);
```

---

## Debugging Tips

### 1. Check API Responses
```javascript
// Add console.log in api.js
console.log("API Response:", result);
```

### 2. Redux DevTools Pattern (if using Redux)
```javascript
// Check state changes
console.log("State before:", state);
// Action dispatch
console.log("State after:", newState);
```

### 3. Network Tab Debugging
- Open DevTools (F12)
- Go to Network tab
- Check API request/response
- Look for 404, 401, 500 errors

### 4. Console Errors
- Check browser console for JavaScript errors
- Look for CORS errors
- Check for TypeError messages

---

## Performance Optimization Tips

### 1. Memoization
```jsx
import { useMemo, useCallback } from "react";

const MyComponent = ({ items }) => {
  const sortedItems = useMemo(() => {
    return items.sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  return <div>{/* render sortedItems */}</div>;
};
```

### 2. Code Splitting
```jsx
import { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

### 3. Image Optimization
```jsx
<img
  src="image.jpg"
  alt="Description"
  loading="lazy"
  width="400"
  height="300"
/>
```

---

## Testing Examples

### 1. Component Test
```javascript
import { render, screen } from "@testing-library/react";
import Login from "./pages/Login";

test("renders login form", () => {
  render(<Login />);
  const emailInput = screen.getByPlaceholderText(/email/i);
  expect(emailInput).toBeInTheDocument();
});
```

### 2. API Mock
```javascript
// Mock API call in tests
jest.mock("../services/api", () => ({
  ticketAPI: {
    getAll: jest.fn(() =>
      Promise.resolve({
        success: true,
        data: [{ _id: "1", title: "Test" }],
      })
    ),
  },
}));
```

---

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=College Helpdesk
```

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/college-helpdesk
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

---

## Useful Commands

```bash
# Frontend
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview       # Preview production build
npm run lint         # Run linter

# Backend
npm start            # Start server
npm run dev          # Start with nodemon
npm test             # Run tests
```

---

## Resources

- [React Docs](https://react.dev)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [CSS-Tricks](https://css-tricks.com)
- [Node.js Docs](https://nodejs.org/docs)
- [MongoDB Docs](https://docs.mongodb.com)

---

**Happy Coding! 🚀**
