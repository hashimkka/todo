# Task Management Dashboard

A modern, feature-rich Task Management Dashboard built with React, Vite, Tailwind CSS, and Zustand. This project demonstrates a mini Trello-like application with drag-and-drop functionality, authentication, and a beautiful dark theme.

![Task Management Dashboard](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

### Core Features
- ✅ **Mocked Authentication** - Simple login system with localStorage persistence
- ✅ **Task Management** - Full CRUD operations (Create, Read, Update, Delete)
- ✅ **Three-Column Board** - Todo, In Progress, and Completed columns
- ✅ **Drag & Drop** - Move tasks between columns seamlessly
- ✅ **Search & Filter** - Real-time search with debounce and status filtering
- ✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ✅ **Dark Theme** - Beautiful dark mode with Poppins font
- ✅ **Loading States** - Proper loading and error handling
- ✅ **Empty States** - Informative empty state UI

### Bonus Features
- 🎨 **Dark Mode Toggle** - Switch between light and dark themes
- 🎯 **Reusable Components** - Modal, Button, Input components
- 🎭 **Smooth Animations** - Fade-in and slide-up animations
- 📱 **Mobile-First** - Responsive sidebar with mobile overlay

## 🚀 Tech Stack

- **React** - UI library with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **@dnd-kit** - Modern drag-and-drop library
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API calls

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm

### Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd task-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - Use any email and password to login (authentication is mocked)

## 🏗️ Architecture

### Folder Structure
```
src/
├── components/
│   ├── auth/
│   │   └── LoginForm.jsx          # Login form component
│   ├── layout/
│   │   ├── MainLayout.jsx         # Main app layout wrapper
│   │   ├── Sidebar.jsx            # Navigation sidebar
│   │   └── Navbar.jsx             # Top navbar with user info
│   ├── tasks/
│   │   ├── TaskBoard.jsx          # Main task board with DnD
│   │   ├── TaskColumn.jsx         # Droppable column component
│   │   ├── TaskCard.jsx           # Draggable task card
│   │   ├── AddTaskModal.jsx       # Add task modal
│   │   └── EditTaskModal.jsx      # Edit task modal
│   ├── common/
│   │   ├── Modal.jsx              # Reusable modal component
│   │   ├── Button.jsx             # Reusable button component
│   │   └── Input.jsx              # Reusable input component
│   └── ui/
│       ├── LoadingSpinner.jsx     # Loading state component
│       └── EmptyState.jsx         # Empty state component
├── pages/
│   ├── Login.jsx                  # Login page
│   └── Dashboard.jsx              # Dashboard page
├── store/
│   ├── authStore.js               # Zustand auth store
│   └── taskStore.js               # Zustand task store
├── hooks/
│   └── useDebounce.js             # Debounce hook for search
├── layouts/
│   └── ProtectedRoute.jsx         # Route protection wrapper
├── utils/
│   └── constants.js               # App constants
├── App.jsx                        # Main app with routing
└── main.jsx                       # App entry point
```

### State Management (Zustand)

**Auth Store** (`authStore.js`)
- `user` - Current user object
- `isAuthenticated` - Authentication status
- `login()` - Login function (accepts any credentials)
- `logout()` - Logout function
- `setUser()` - Set user manually

**Task Store** (`taskStore.js`)
- `tasks` - Array of all tasks
- `loading` - Loading state
- `error` - Error message
- `searchQuery` - Current search query
- `filterStatus` - Current filter status
- `fetchTasks()` - Fetch tasks from API
- `addTask()` - Add new task
- `updateTask()` - Update existing task
- `deleteTask()` - Delete task
- `toggleStatus()` - Move task between columns

### API Integration

The app fetches initial tasks from JSONPlaceholder API:
```
https://jsonplaceholder.typicode.com/todos
```

Tasks are transformed to include:
- `id` - Unique identifier
- `title` - Task title
- `description` - Task description
- `status` - todo | in-progress | completed
- `completed` - Boolean flag
- `createdAt` - Timestamp

## 🎯 Key Design Decisions

### 1. **Zustand over Redux**
- Lighter weight and simpler API
- Built-in persistence middleware
- Less boilerplate code

### 2. **@dnd-kit over react-beautiful-dnd**
- Modern, actively maintained
- Better performance
- More flexible API

### 3. **Tailwind CSS**
- Rapid development
- Consistent design system
- Easy dark mode implementation

### 4. **Component Architecture**
- Separation of concerns (UI, logic, state)
- Reusable components (Modal, Button, Input)
- Clean, maintainable code structure

## 🔄 Tradeoffs Made

### 1. **Mocked Authentication**
- **Pro**: Simple to implement, no backend needed
- **Con**: Not production-ready, accepts any credentials
- **Future**: Integrate with real auth service (Firebase, Auth0)

### 2. **In-Memory Task Storage**
- **Pro**: Fast, works offline after initial load
- **Con**: Changes lost on page refresh (except localStorage)
- **Future**: Integrate with real backend API

### 3. **Client-Side Filtering**
- **Pro**: Instant results, no API calls
- **Con**: Not scalable for large datasets
- **Future**: Server-side pagination and filtering

## 🚧 Future Improvements

### If More Time Available

1. **Testing**
   - Unit tests with React Testing Library
   - Integration tests for user flows
   - E2E tests with Playwright

2. **TypeScript**
   - Add type safety across the application
   - Better IDE support and autocomplete

3. **Advanced Features**
   - Task due dates and reminders
   - Task priority levels
   - Task categories/tags
   - User avatars and profiles
   - Activity history/audit log
   - Task comments and attachments

4. **Performance**
   - Virtual scrolling for large task lists
   - Optimistic UI updates
   - Service worker for offline support

5. **Backend Integration**
   - Real authentication with JWT
   - Database persistence (PostgreSQL/MongoDB)
   - WebSocket for real-time updates
   - File upload for attachments

6. **UI/UX Enhancements**
   - Keyboard shortcuts
   - Undo/redo functionality
   - Bulk operations
   - Custom themes and colors
   - Accessibility improvements (ARIA labels)

## 📸 Screenshots

### Login Page
Clean, modern login interface with dark theme.

### Dashboard
Three-column task board with drag-and-drop functionality.

### Task Management
Add, edit, and delete tasks with modal interfaces.

## 🎨 Design System

### Colors
- **Primary**: Indigo (#6366f1)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Dark Background**: Slate (#0f172a)
- **Dark Card**: Slate (#1e293b)

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

## 📝 License

This project is created as a technical assignment and is free to use for educational purposes.

## 👨‍💻 Developer Notes

### Running Tests
```bash
npm run test
```

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🤝 Contributing

This is a technical assignment project. Feel free to fork and experiment!

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
