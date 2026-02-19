# Student Finance Tracker - MERN Stack Application

## Project Overview
- **Project Name**: Student Finance Tracker
- **Type**: Full-stack Web Application (MERN)
- **Core Functionality**: A premium dashboard for students to track income, expenses, budgets, and savings
- **Target Users**: Students who want to manage their finances

## Architecture
```
Student_Finanace_Tracker/
├── backend/           # Express.js API
│   ├── config/        # Database configuration
│   ├── middleware/    # Auth middleware
│   ├── models/        # Mongoose models
│   ├── routes/        # API routes
│   ├── controllers/   # Route controllers
│   └── server.js      # Entry point
│
└── frontend/          # React.js App
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── context/     # Auth context
    │   ├── services/    # API services
    │   └── App.js
    └── package.json
```

## Database Models

### User Model
```
javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed)
}
```

### Transaction Model
```
javascript
{
  userId: ObjectId (ref: User),
  type: String (enum: 'income', 'expense'),
  category: String,
  amount: Number (required),
  date: Date (default: Date.now)
}
```

### Budget Model
```
javascript
{
  userId: ObjectId (ref: User),
  monthlyLimit: Number,
  month: String (YYYY-MM format)
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Transactions
- `POST /api/transactions` - Add new transaction
- `GET /api/transactions` - Get all transactions for user
- `DELETE /api/transactions/:id` - Delete transaction

### Budget
- `POST /api/budget` - Set/update budget
- `GET /api/budget` - Get current month's budget
- `GET /api/budget/summary` - Get financial summary

## Frontend Pages

1. **Login Page** (`/login`)
   - Email and password fields
   - Link to register page
   - Premium gradient design

2. **Register Page** (`/register`)
   - Name, email, password fields
   - Link to login page

3. **Dashboard Page** (`/dashboard`)
   - Sidebar navigation
   - Summary cards (Income, Expense, Savings, Budget)
   - Chart.js visualization
   - Transaction history table
   - Add transaction modal
   - Budget management

## UI/UX Design

### Color Palette
- Primary: `#6366f1` (Indigo)
- Secondary: `#8b5cf6` (Purple)
- Background: `#0f172a` (Dark slate)
- Card Background: `#1e293b` (Slate)
- Success/Income: `#10b981` (Emerald)
- Danger/Expense: `#ef4444` (Red)
- Text Primary: `#f8fafc` (White)
- Text Secondary: `#94a3b8` (Gray)

### Layout
- Sidebar: Fixed left, 250px width
- Main content: Fluid, responsive
- Cards: Rounded corners, subtle shadows
- Charts: Responsive containers

### Features
- Responsive design (mobile/tablet/desktop)
- Animated transitions
- Form validation
- Loading states
- Error handling
- Logout functionality
