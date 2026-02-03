# 🏗️ System Architecture & User Flow

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     BROWSER (Frontend)                       │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           React Application (Port 5173)                │ │
│  │                                                         │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐  │ │
│  │  │  Login Page  │  │ Register     │  │  Dashboard  │  │ │
│  │  │  (Public)    │  │  Page        │  │  (Protected)│  │ │
│  │  └──────────────┘  └──────────────┘  └─────────────┘  │ │
│  │         │                                    ▲          │ │
│  │         └─────────────────────────────────────          │ │
│  │                                                         │ │
│  │  Dashboard Components:                                 │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │  StudentDashboard  │  StaffDashboard │ AdminDash  │ │
│  │  │  ├─ Create Ticket  │ ├─ View Tickets │├─Overview  │ │
│  │  │  ├─ View Tickets   │ ├─ Update Status││├─Depts    │ │
│  │  │  ├─ Track Status   │ └─ Add Comments ││├─Staff    │ │
│  │  │  └─ View Comments  │                  │└─Reports   │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  │                                                         │ │
│  │  Services Layer:                                        │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │   api.js (Service Calls)                         │  │ │
│  │  │   - authAPI.login/register/logout                │  │ │
│  │  │   - ticketAPI.create/get/update/delete           │  │ │
│  │  │   - commentAPI.create/getByTicket                │  │ │
│  │  │   - departmentAPI.getAll/create                  │  │ │
│  │  │   - analyticsAPI.getStats                        │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  │                                                         │ │
│  │  Storage:                                               │ │
│  │  └─ localStorage: { token, user }                      │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │ HTTP/JSON
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  Backend API (Port 5000)                     │
│                   Node.js + Express                          │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              Route Handlers                            │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────────┐   │ │
│  │  │ Auth Routes  │  │ Ticket Routes│  │ Dept Routes│   │ │
│  │  │ /auth/*      │  │ /tickets/*   │  │ /depts/*   │   │ │
│  │  └──────────────┘  └──────────────┘  └────────────┘   │ │
│  │                                                         │ │
│  │  ┌──────────────┐  ┌──────────────┐                    │ │
│  │  │ Middleware   │  │ Controllers  │                    │ │
│  │  │ - JWT Auth   │  │ - Business   │                    │ │
│  │  │ - CORS       │  │   Logic      │                    │ │
│  │  │ - Validation │  │              │                    │ │
│  │  └──────────────┘  └──────────────┘                    │ │
│  └────────────────────────────────────────────────────────┘ │
│                          │
│                          ▼
│  ┌────────────────────────────────────────────────────────┐ │
│  │         Database Layer (Models/Schemas)                │ │
│  │  ┌─────────────┐ ┌─────────────┐ ┌──────────────┐     │ │
│  │  │ User Model  │ │Ticket Model │ │ Comment Model│     │ │
│  │  │ - name      │ │ - title     │ │ - text       │     │ │
│  │  │ - email     │ │ - status    │ │ - author     │     │ │
│  │  │ - password  │ │ - priority  │ │ - createdAt  │     │ │
│  │  │ - role      │ │ - category  │ └──────────────┘     │ │
│  │  └─────────────┘ └─────────────┘                       │ │
│  │                                                         │ │
│  │  ┌──────────────┐  ┌──────────────┐                    │ │
│  │  │ Dept Model   │  │ Staff Model   │                   │ │
│  │  │ - name       │  │ - name        │                   │ │
│  │  │ - email      │  │ - department  │                   │ │
│  │  │ - head       │  │ - tickets     │                   │ │
│  │  └──────────────┘  └──────────────┘                    │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │ MongoDB Protocol
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  MongoDB Database                            │
│                                                              │
│  Database: college-helpdesk                                 │
│                                                              │
│  Collections:                                                │
│  ├─ users           (Student/Staff/Admin accounts)          │
│  ├─ tickets         (Support tickets)                        │
│  ├─ comments        (Ticket comments)                        │
│  ├─ departments     (College departments)                    │
│  └─ analytics       (System statistics)                      │
└─────────────────────────────────────────────────────────────┘
```

## User Flow Diagrams

### 1️⃣ Student Journey

```
┌─────────────┐
│   START     │
│  (Browser)  │
└──────┬──────┘
       │
       ▼
┌──────────────────────┐
│  Visit Login Page     │
│ (http://localhost:5173)
└──────┬───────────────┘
       │
       ├─ New User? ──► Register ──┐
       │                           │
       └─ Existing? ──► Enter Email & Password
                       │
                       ▼
          ┌────────────────────────────┐
          │ Backend validates & sends  │
          │ JWT token                  │
          └────────────┬───────────────┘
                       │
                       ▼
          ┌────────────────────────────┐
          │ Frontend stores token &    │
          │ redirects to Dashboard     │
          └────────────┬───────────────┘
                       │
                       ▼
          ┌────────────────────────────┐
          │ StudentDashboard Loads     │
          │ - Shows my tickets         │
          │ - Shows statistics         │
          └────────────┬───────────────┘
                       │
         ┌─────────────┴──────────────┐
         │                            │
         ▼                            ▼
    ┌─────────────┐          ┌──────────────────┐
    │ View Tickets│          │ Create New Ticket│
    │ - Filter    │          │ - Fill form      │
    │ - Sort      │          │ - Select dept    │
    │ - Details   │          │ - Set priority   │
    └─────────────┘          └──────┬───────────┘
                                    │
                                    ▼
                         ┌────────────────────────┐
                         │ Send POST to /tickets  │
                         └────────────┬───────────┘
                                      │
                                      ▼
                         ┌────────────────────────┐
                         │ Ticket Created!        │
                         │ Get notification       │
                         │ Ticket ID shown        │
                         └────────────────────────┘
```

### 2️⃣ Staff Journey

```
┌──────────────────────┐
│  Staff Login         │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ StaffDashboard Loads │
│ - View assigned      │
│   tickets            │
│ - Filter by status   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Ticket List (Left Side)      │
│ ┌────────────────────────┐   │
│ │ Ticket 1  [Open]       │ ◄─┼─ Click to select
│ │ Ticket 2  [In Progress]│   │
│ │ Ticket 3  [Open]       │   │
│ └────────────────────────┘   │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Ticket Detail (Right Side)   │
│ ┌────────────────────────┐   │
│ │ Title: "Fee issue"     │   │
│ │ Status: Open   [▼]     │◄──┼─ Change to "In Progress"
│ │ Priority: High         │   │
│ │ Description: ...       │   │
│ │                        │   │
│ │ Comments:              │   │
│ │ "Student: Fee unpaid"  │   │
│ │ "Staff: Processing..." │   │
│ │                        │   │
│ │ [Add Comment] ◄────────┼─ Write response
│ │ [Post]                 │   │
│ └────────────────────────┘   │
└──────────────────────────────┘
```

### 3️⃣ Admin Journey

```
┌──────────────────────┐
│  Admin Login         │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Admin Dashboard with Tabs             │
│ [Overview] [Depts] [Staff] [Reports] │
└──────┬───────────────────────────────┘
       │
       ├──────────────────────────────┐
       │                              │
       ▼                              ▼
   ┌─────────────┐          ┌──────────────────┐
   │ Overview Tab│          │ Departments Tab  │
   │ - Stats     │          │ - List depts     │
   │ - Recent    │          │ - [+ Add]        │
   │   tickets   │          │ - Edit depts     │
   └─────────────┘          └──────────────────┘
       │                              │
       ├──────────────────────────────┤
       │                              │
       ▼                              ▼
   ┌─────────────┐          ┌──────────────────┐
   │ Reports Tab │          │ Staff Tab        │
   │ - Analytics │          │ - List staff     │
   │ - Charts    │          │ - [+ Add]        │
   │ - Metrics   │          │ - Assign tickets │
   └─────────────┘          └──────────────────┘
```

## Data Flow Example: Create Ticket

```
┌─────────────┐
│   Student   │
│   Fills     │
│   Form      │
└──────┬──────┘
       │ {title, desc, dept, priority}
       ▼
┌─────────────────────────┐
│  Frontend Validation    │
│  - Check required fields│
│  - Validate email       │
└──────┬──────────────────┘
       │ (Valid)
       ▼
┌──────────────────────────────────┐
│  POST /api/tickets               │
│  + Headers: {Authorization: JWT} │
│  + Body: {ticketData}            │
└──────┬───────────────────────────┘
       │ (HTTP Request)
       ▼
┌──────────────────────┐
│  Backend Processing  │
│  - Verify JWT token  │
│  - Validate data     │
│  - Save to MongoDB   │
│  - Generate ID       │
└──────┬───────────────┘
       │ (201 Created)
       ▼
┌─────────────────────────┐
│  Response: {            │
│    success: true,       │
│    data: {              │
│      _id: "xyz123...",  │
│      title: "...",      │
│      status: "open"     │
│    }                    │
│  }                      │
└──────┬──────────────────┘
       │
       ▼
┌──────────────────────────┐
│  Frontend Updates UI     │
│  - Show success message  │
│  - Add ticket to list    │
│  - Update statistics     │
│  - Clear form            │
└──────────────────────────┘
```

## Role-Based Access Control (RBAC)

```
┌────────────────────────────────────────────────────────┐
│              RBAC Matrix                               │
├────────────────────────────────────────────────────────┤
│ Action                │ Student │ Staff  │ Admin      │
├───────────────────────┼─────────┼────────┼────────────┤
│ Create Ticket         │ ✅      │ ❌     │ ✅         │
│ View Own Tickets      │ ✅      │ ❌     │ ❌         │
│ View Assigned Tickets │ ❌      │ ✅     │ ✅         │
│ Update Ticket Status  │ ❌      │ ✅     │ ✅         │
│ Add Comments          │ ✅      │ ✅     │ ❌         │
│ Create Department     │ ❌      │ ❌     │ ✅         │
│ Manage Staff          │ ❌      │ ❌     │ ✅         │
│ View Analytics        │ ❌      │ ❌     │ ✅         │
│ Delete Tickets        │ ❌      │ ❌     │ ✅         │
└────────────────────────────────────────────────────────┘
```

## Ticket Lifecycle

```
           Create (Student)
                  │
                  ▼
           ┌─────────────┐
           │    OPEN     │
           │ - Ticket    │
           │   created   │
           │ - Waiting   │
           │   for staff │
           └──────┬──────┘
                  │
         Staff reviews and starts work
                  │
                  ▼
           ┌──────────────────┐
           │  IN PROGRESS     │
           │ - Staff assigned │
           │ - Working on it  │
           │ - Comments added │
           └──────┬───────────┘
                  │
         Issue resolved / Solution provided
                  │
                  ▼
           ┌──────────────────┐
           │  RESOLVED        │
           │ - Solution given │
           │ - Status updated │
           │ - Ticket closed  │
           └──────────────────┘
```

## Technology Stack Relationship

```
┌─────────────────────────────────────────────────────────┐
│                  Frontend Layer                          │
│                   React 19                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Components, State Management, Routing (React      │  │
│  │ Router 7), HTTP Client (Fetch)                   │  │
│  └──────────────────────────────────────────────────┘  │
│                        │                                │
│              (JSON over HTTP/HTTPS)                     │
│                        │                                │
├─────────────────────────────────────────────────────────┤
│                  Backend Layer                           │
│              Node.js + Express                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Routes, Controllers, Middleware, Business Logic  │  │
│  │ JWT Auth, Request Validation, Error Handling     │  │
│  └──────────────────────────────────────────────────┘  │
│                        │                                │
│            (MongoDB Query Protocol)                     │
│                        │                                │
├─────────────────────────────────────────────────────────┤
│                 Database Layer                           │
│               MongoDB (NoSQL)                            │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Collections: Users, Tickets, Comments, Depts...  │  │
│  │ BSON Documents, Indexes, Aggregation Pipeline    │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

**This architecture ensures scalability, security, and maintainability! 🏗️**
