# 🎓 College Helpdesk - Complete Setup Guide

## Project Structure

```
pro/
├── backend/          # Node.js + Express + MongoDB
│   ├── app.js
│   ├── server.js
│   └── package.json
└── frontend/         # React + Vite
    ├── src/
    ├── package.json
    └── vite.config.js
```

## ⚡ Quick Start (Complete Setup)

### Step 1: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
# Add: MONGODB_URI=mongodb://localhost:27017/college-helpdesk
# Add: JWT_SECRET=your_secret_key
# Add: PORT=5000

# Run development server
npm run dev
```

**Backend will run on:** `http://localhost:5000`

### Step 2: Setup Frontend

```bash
# Navigate to frontend (new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will run on:** `http://localhost:5173`

## 🗄️ Backend Features Required

Make sure your backend implements these endpoints:

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Tickets
- `GET /api/tickets` - Get all tickets (with filters)
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/:id` - Get ticket details
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Comments
- `GET /api/tickets/:id/comments` - Get comments on ticket
- `POST /api/tickets/:id/comments` - Add comment

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department

### Staff
- `GET /api/staff` - Get all staff
- `POST /api/staff/:id/assign` - Assign ticket to staff

### Analytics
- `GET /api/analytics/stats` - Dashboard statistics
- `GET /api/analytics/tickets-by-status` - Ticket status breakdown

## 📊 Database Schema (MongoDB)

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  password: String (hashed),
  role: String ("student" | "staff" | "admin"),
  department: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Tickets Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  priority: String ("low" | "medium" | "high"),
  status: String ("open" | "in-progress" | "resolved"),
  studentId: ObjectId,
  studentName: String,
  department: ObjectId,
  assignedTo: ObjectId (staff),
  createdAt: Date,
  updatedAt: Date
}
```

### Comments Collection
```javascript
{
  _id: ObjectId,
  ticketId: ObjectId,
  authorId: ObjectId,
  authorName: String,
  text: String,
  createdAt: Date
}
```

## 🔐 Authentication Flow

1. User registers/login on frontend
2. Backend validates and returns JWT token
3. Frontend stores token in localStorage
4. All API requests include token in header: `Authorization: Bearer <token>`

## 🎨 Frontend Features

### Student View
✅ Create tickets
✅ View own tickets
✅ Track status
✅ View comments
✅ Dashboard with statistics

### Staff View
✅ View assigned tickets
✅ Update ticket status
✅ Add responses/comments
✅ Filter tickets by status
✅ See ticket details

### Admin View
✅ Dashboard overview
✅ Manage departments
✅ Manage staff members
✅ View analytics/reports
✅ System-wide ticket view

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **React Router 7** - Navigation
- **Vite** - Build tool
- **CSS3** - Styling

### Backend (To be implemented)
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **bcrypt** - Password hashing

## 📝 Important API Response Format

All APIs should follow this format:

```javascript
// Success Response
{
  success: true,
  data: { /* actual data */ },
  message: "Operation successful"
}

// Error Response
{
  success: false,
  message: "Error description"
}
```

## 🔄 Data Flow Example

### Creating a Ticket (Student)
1. Student fills form with title, description, category, priority, department
2. Frontend sends POST request to `/api/tickets`
3. Backend validates and stores in MongoDB
4. Response returns created ticket ID
5. Frontend shows success message
6. Ticket appears in student's dashboard

### Updating Ticket Status (Staff)
1. Staff selects ticket from list
2. Changes status dropdown (open → in-progress → resolved)
3. Frontend sends PUT request to `/api/tickets/:id`
4. Backend updates ticket in database
5. Response confirms update
6. Frontend refreshes ticket list

## 🧪 Testing the Frontend

### Login Page
- Test with demo credentials
- Test validation (empty fields, invalid email)
- Test error messages

### Create Ticket
- Fill all fields correctly
- Test form validation
- Verify ticket appears in list

### View Tickets
- Filter by status
- Check statistics accuracy
- View ticket details

### Comment on Ticket (Staff)
- Add comment text
- Verify comment appears
- Check timestamps

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the dist/ folder
```

### Backend (Heroku/Railway)
```bash
# Set environment variables
# Deploy using Git or Docker
```

## 📱 Mobile Testing

Test on mobile browser:
```bash
# Find your machine IP
ipconfig getifaddr en0  # Mac
ipconfig             # Windows

# Access from phone
http://<your-ip>:5173
```

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Cannot connect to backend | Check API URL in services/api.js and backend port |
| Login not working | Verify backend auth endpoints and JWT secret |
| Tokens invalid | Clear localStorage and login again |
| Styling broken | Clear browser cache and rebuild (npm run dev) |
| CORS errors | Add frontend origin to backend CORS config |

## 📚 Learning Resources

- [React Hooks Guide](https://react.dev/reference/react)
- [REST API Best Practices](https://restfulapi.net/)
- [JWT Authentication](https://jwt.io/introduction)
- [MongoDB Documentation](https://docs.mongodb.com/)

## 🎯 Next Steps

1. ✅ Frontend is complete
2. ⏳ Implement backend API endpoints
3. ⏳ Connect MongoDB database
4. ⏳ Test all features
5. ⏳ Deploy to production

## 💡 Pro Tips

- Use browser DevTools (F12) to debug
- Check Network tab for API requests
- Use Console for JavaScript errors
- Keep backend terminal open for logs
- Hot reload enabled for both frontend and backend

## 📞 Support

- Check browser console for errors (F12)
- Check backend terminal for API errors
- Verify .env files are set correctly
- Ensure ports aren't in use: `lsof -i :5000` (backend), `lsof -i :5173` (frontend)

---

**Ready to launch? Run both servers and visit http://localhost:5173! 🚀**
