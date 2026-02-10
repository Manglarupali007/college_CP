const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { readDB, writeDB, getDB, updateDB, addItemToDB } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("uploads"));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});

// Load database
let db = getDB();
let users = db.users;
let departments = db.departments;
let tickets = db.tickets;
let comments = db.comments;
let ticketId = (tickets.length > 0 ? Math.max(...tickets.map(t => parseInt(t._id))) : 0) + 1;
let commentId = (comments.length > 0 ? Math.max(...comments.map(c => parseInt(c._id))) : 0) + 1;

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

// Auth Routes
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Support legacy plain-text passwords while migrating to bcrypt
    let isValidPassword = false;
    try {
      if (typeof user.password === 'string' && user.password.startsWith('$2')) {
        // bcrypt hash
        isValidPassword = bcrypt.compareSync(password, user.password);
      } else {
        // legacy plain text (upgrade after successful login)
        isValidPassword = password === user.password;
        if (isValidPassword) {
          // Upgrade stored password to hashed value
          const newHash = bcrypt.hashSync(password, 10);
          user.password = newHash;
          db = getDB();
          db.users = users;
          writeDB(db);
        }
      }
    } catch (e) {
      isValidPassword = false;
    }

    if (!isValidPassword) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "24h" });

    res.json({
      success: true,
      token,
      user: { id: user.id, email: user.email, role: user.role, name: user.name }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
});

app.post("/api/auth/register", (req, res) => {
  const { email, password, role, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ success: false, message: "Email, password, and name are required" });
  }

  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ success: false, message: "Email already registered" });
  }

  // Hash the password before storing
  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser = { id: users.length + 1, email, password: hashedPassword, role: role || "student", name };

  users.push(newUser);

  // Save to database
  db = getDB();
  db.users = users;
  writeDB(db);

  res.json({ success: true, message: "Registration successful", user: { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name } });
});

app.get("/api/auth/me", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      }
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

// Department Routes
app.get("/api/departments", (req, res) => {
  res.json({
    success: true,
    data: departments
  });
});

app.post("/api/departments", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Department name is required"
    });
  }

  const newDept = {
    _id: (departments.length + 1).toString(),
    name
  };

  departments.push(newDept);

  res.json({
    success: true,
    data: newDept
  });
});

// Ticket Routes
app.get("/api/tickets", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  const { status } = req.query;
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.id);

    let result = tickets;

    // Students see only their own tickets
    if (user.role === "student") {
      result = tickets.filter(t => t.createdBy === decoded.id);
    }
    // Staff/Admin see all tickets

    if (status) {
      result = result.filter(t => t.status === status);
    }

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

app.post("/api/tickets", (req, res) => {
  const { title, description, category, priority, department } = req.body;
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  if (!title || !description || !department) {
    return res.status(400).json({
      success: false,
      message: "Title, description, and department are required"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    const newTicket = {
      _id: ticketId.toString(),
      title,
      description,
      category: category || "other",
      priority: priority || "medium",
      department,
      status: "open",
      createdBy: decoded.id,
      attachments: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tickets.push(newTicket);
    ticketId++;

    // Save to database
    db = getDB();
    db.tickets = tickets;
    writeDB(db);

    res.json({
      success: true,
      data: newTicket
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

app.get("/api/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t._id === req.params.id);

  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found"
    });
  }

  res.json({
    success: true,
    data: ticket
  });
});

app.put("/api/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t._id === req.params.id);

  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found"
    });
  }

  const { status, priority, description } = req.body;

  if (status) ticket.status = status;
  if (priority) ticket.priority = priority;
  if (description) ticket.description = description;
  ticket.updatedAt = new Date();

  // Persist to database
  let db = getDB();
  db.tickets = tickets;
  writeDB(db);

  res.json({
    success: true,
    data: ticket
  });
});

app.delete("/api/tickets/:id", (req, res) => {
  const index = tickets.findIndex(t => t._id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found"
    });
  }

  tickets.splice(index, 1);

  // Persist to database
  let db = getDB();
  db.tickets = tickets;
  writeDB(db);

  res.json({
    success: true,
    message: "Ticket deleted"
  });
});

// File Upload Routes
app.post("/api/tickets/:ticketId/upload", upload.single("file"), (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  const ticketId = req.params.ticketId;

  if (!token) {
    if (req.file) fs.unlinkSync(req.file.path);
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "No file uploaded"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const ticket = tickets.find(t => t._id === ticketId);

    if (!ticket) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({
        success: false,
        message: "Ticket not found"
      });
    }

    // Initialize attachments array if it doesn't exist
    if (!ticket.attachments) {
      ticket.attachments = [];
    }

    const attachment = {
      _id: Date.now().toString(),
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/${req.file.filename}`,
      size: req.file.size,
      uploadedBy: decoded.id,
      uploadedAt: new Date()
    };

    ticket.attachments.push(attachment);

    // Persist to database
    let db = getDB();
    db.tickets = tickets;
    writeDB(db);

    res.json({
      success: true,
      data: attachment
    });
  } catch (error) {
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

// Comment Routes
app.post("/api/tickets/:ticketId/comments", (req, res) => {
  const { text } = req.body;
  const token = req.headers.authorization?.split(" ")[1];
  const ticketId = req.params.ticketId;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized"
    });
  }

  if (!text || !text.trim()) {
    return res.status(400).json({
      success: false,
      message: "Comment text is required"
    });
  }

  const ticket = tickets.find(t => t._id === ticketId);
  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = users.find(u => u.id === decoded.id);

    const newComment = {
      _id: commentId.toString(),
      ticketId,
      text: text.trim(),
      authorId: decoded.id,
      authorName: user?.name || "Unknown",
      authorRole: user?.role || "user",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    comments.push(newComment);
    commentId++;

    // Persist to database
    let db = getDB();
    db.comments = comments;
    writeDB(db);

    res.json({
      success: true,
      data: newComment
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
});

app.get("/api/tickets/:ticketId/comments", (req, res) => {
  const ticketId = req.params.ticketId;

  const ticket = tickets.find(t => t._id === ticketId);
  if (!ticket) {
    return res.status(404).json({
      success: false,
      message: "Ticket not found"
    });
  }

  const ticketComments = comments.filter(c => c.ticketId === ticketId);

  res.json({
    success: true,
    data: ticketComments
  });
});

app.delete("/api/comments/:id", (req, res) => {
  const index = comments.findIndex(c => c._id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Comment not found"
    });
  }

  comments.splice(index, 1);

  res.json({
    success: true,
    message: "Comment deleted"
  });
});

app.get("/", (req, res) => {
  res.send("Helpdesk API running");
});

module.exports = app;
