# College Helpdesk - Frontend Documentation

## 🎓 Project Overview

This is a complete, interactive frontend for the College Helpdesk & Student Support System. It provides a centralized platform where students can raise support tickets for various college-related issues (fees, hostel, exams, certificates, IT/Library), and staff/admin can manage and resolve these tickets.

## 🎯 Key Features

### ✅ For Students
- **Create Tickets**: Submit complaints/requests with detailed description
- **Track Status**: Real-time status updates (Open → In Progress → Resolved)
- **View Comments**: See staff responses and updates on their tickets
- **Dashboard Analytics**: View statistics of all tickets at a glance

### ✅ For Staff
- **Ticket Assignment**: View and manage assigned tickets
- **Update Status**: Change ticket status as work progresses
- **Add Comments**: Respond to students with updates
- **Filter & Search**: Organized ticket management by status

### ✅ For Admin
- **Dashboard Overview**: System-wide statistics and analytics
- **Department Management**: Create and manage departments
- **Staff Management**: Manage staff members and assignments
- **Reports & Analytics**: View detailed reports and performance metrics

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                    # Top navigation bar
│   │   ├── Navbar.css
│   │   ├── StudentDashboard.jsx          # Student view
│   │   ├── StaffDashboard.jsx            # Staff view
│   │   ├── AdminDashboard.jsx            # Admin view
│   │   ├── TicketForm.jsx                # Create ticket form
│   │   ├── TicketList.jsx                # Display tickets grid
│   │   ├── TicketList.css
│   │   ├── TicketDetail.jsx              # Ticket detail view
│   │   ├── TicketDetail.css
│   │   └── Dashboard.css
│   ├── pages/
│   │   ├── Login.jsx                     # Login page
│   │   ├── Register.jsx                  # Registration page
│   │   └── Dashboard.jsx                 # Main dashboard
│   ├── services/
│   │   └── api.js                        # API service calls
│   ├── App.jsx                           # Main app component
│   ├── App.css                           # Global styles
│   ├── index.css                         # Base styles
│   └── main.jsx                          # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Backend API running on `http://localhost:5000`

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Server will run on `http://localhost:5173`

## 🎨 UI/UX Highlights

### Design System
- **Color Scheme**: Purple primary (#4f46e5) with supporting colors for different states
- **Typography**: System font stack for better performance
- **Spacing**: Consistent 5px-20px gap system
- **Shadows**: Subtle elevation effects for depth

### Components Used
- **Responsive Grid Layout**: Auto-fit columns for different screen sizes
- **Interactive Cards**: Hover effects and smooth transitions
- **Status Badges**: Color-coded status indicators
- **Modal Forms**: Clean, focused input experiences
- **Toast Notifications**: Alert system for feedback

### Mobile Responsive
- Tablet-friendly breakpoints at 768px
- Touch-friendly button sizes
- Flexible grid layouts
- Optimized navigation

## 📋 Core Components

### 1. **Navbar.jsx**
- Displays user info and role
- Dropdown menu for logout
- Sticky positioning

### 2. **StudentDashboard.jsx**
- Create new tickets
- View all personal tickets with filters
- See ticket statistics
- Responsive grid layout

### 3. **StaffDashboard.jsx**
- View assigned tickets
- Split-view: ticket list + detail
- Update ticket status
- Add comments/responses

### 4. **AdminDashboard.jsx**
- Multi-tab interface (Overview, Departments, Staff, Reports)
- System analytics and statistics
- Department management
- Staff member management

### 5. **TicketForm.jsx**
- Create ticket with title, description, category, priority
- Department selection dropdown
- Form validation
- Error handling

### 6. **TicketList.jsx**
- Grid of ticket cards
- Priority color coding
- Status badges
- Quick actions

### 7. **TicketDetail.jsx**
- Full ticket information
- Comments thread
- Status change (for staff)
- Add new comment form

## 🔌 API Integration

All API calls are made through `services/api.js`:

```javascript
// Authentication
authAPI.login({ email, password })
authAPI.register(userData)
authAPI.logout()

// Tickets
ticketAPI.create(ticketData)
ticketAPI.getAll(filters)
ticketAPI.getById(id)
ticketAPI.update(id, data)

// Comments
commentAPI.create(ticketId, text)
commentAPI.getByTicket(ticketId)

// Departments & Staff
departmentAPI.getAll()
staffAPI.getAll()

// Analytics
analyticsAPI.getDashboardStats()
```

## 🎭 Authentication Flow

1. User lands on Login page
2. Enters email & password
3. Token stored in localStorage
4. User redirected to Dashboard
5. Role-based view shown (student/staff/admin)
6. Token sent in all API requests

## 🎨 Styling Guide

### CSS Classes Used
- `.btn`, `.btn-primary`, `.btn-secondary`, etc. - Button styles
- `.card` - Card container
- `.alert`, `.alert-success`, `.alert-danger` - Alert messages
- `.badge`, `.badge-primary`, `.badge-success` - Badge labels
- `.grid`, `.grid-2`, `.grid-3` - Grid layouts
- `.flex`, `.flex-center`, `.flex-between` - Flexbox utilities
- `.mt-*`, `.mb-*`, `.p-*` - Margin and padding utilities

### Color Variables
```css
--primary: #4f46e5
--success: #10b981
--danger: #ef4444
--warning: #f59e0b
--gray-*: Various gray shades
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🔐 Security Features

- JWT token-based authentication
- Tokens stored in localStorage (can be improved to secure cookies)
- Role-based access control (RBAC)
- Protected routes

## ⚡ Performance Features

- Lazy loading with dynamic imports
- CSS transitions for smooth animations
- Optimized re-renders with React hooks
- Efficient state management

## 📝 State Management

Using React hooks:
- `useState` for local component state
- `useEffect` for data fetching
- `useNavigate` for routing
- Props drilling for parent-child communication

## 🛠️ Development Tips

### Adding a New Page
1. Create component in `pages/` or `components/`
2. Add route in `App.jsx`
3. Create associated CSS file
4. Import and use API services from `services/api.js`

### Adding a New Feature
1. Create component with clear responsibility
2. Use API services for data
3. Add proper error handling
4. Include loading states
5. Style with existing utility classes

### Common Patterns

**Fetching Data:**
```javascript
useEffect(() => {
  fetchData();
}, [dependency]);

const fetchData = async () => {
  try {
    const result = await ticketAPI.getAll();
    if (result.success) {
      setData(result.data);
    }
  } catch (err) {
    setError(err.message);
  }
};
```

**Form Handling:**
```javascript
const [formData, setFormData] = useState({...});

const handleChange = (e) => {
  setFormData(prev => ({
    ...prev,
    [e.target.name]: e.target.value
  }));
};
```

## 📚 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.13.0"
}
```

## 🎯 Demo Credentials

```
Role: Student
Email: student@college.com
Password: password123

Role: Staff
Email: staff@college.com
Password: password123

Role: Admin
Email: admin@college.com
Password: password123
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

Creates `dist/` folder with optimized build.

### Environment Variables (if needed)
Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

Access in code:
```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api"
```

## 🐛 Troubleshooting

### CORS Issues
- Ensure backend allows frontend origin
- Check API URL in `services/api.js`

### Token Not Persisting
- Clear localStorage and login again
- Check browser console for errors

### Styling Issues
- Clear browser cache
- Restart dev server
- Check CSS file imports

## 📖 Helpful Links

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)

## 🤝 Contributing

1. Follow existing code structure
2. Use descriptive component names
3. Add comments for complex logic
4. Test all features before committing
5. Keep CSS organized and reusable

## 📄 License

This project is for educational purposes.

---

**Happy Coding! 🎓✨**
