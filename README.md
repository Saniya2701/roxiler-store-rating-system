# Store Rating System

A professional full-stack web application for managing store ratings with role-based access control.

## Project Overview

The Store Rating System allows users to submit and manage ratings for retail stores. The application supports three distinct user roles: System Administrator, Normal User, and Store Owner, each with specific capabilities and permissions.

## Features

### Core Features
- User authentication with JWT tokens
- Secure password hashing with bcryptjs
- Role-based access control (3 roles)
- Store rating system (1-5 stars)
- User management
- Dashboard with statistics
- Search, filter, and sorting capabilities

### User Roles

#### System Administrator
- View dashboard with system statistics (total users, stores, ratings)
- Manage users (create admin and normal users)
- Manage stores
- View detailed user information
- Search and filter users by name, email, address, role
- View store details and ratings

#### Normal User
- Self-registration
- Browse all stores
- View store ratings
- Submit ratings (1-5)
- Update existing ratings
- Search stores by name and address
- Change password
- One rating per store (unique constraint)

#### Store Owner
- View their store dashboard
- View average store rating
- See list of users who rated their store
- View individual ratings
- Change password
- Access only to their own store data

## Technology Stack

### Frontend
- React.js 18
- Vite (build tool)
- React Router v6 (routing)
- Axios (HTTP client)
- Tailwind CSS (styling)

### Backend
- Node.js
- Express.js
- PostgreSQL (database)
- JWT (authentication)
- bcryptjs (password hashing)

### Development Tools
- npm (package manager)
- Postman (API testing)

## Architecture Overview

### Frontend Architecture
```
src/
├── pages/          # Page components
├── components/     # Reusable components
├── context/        # React Context for state
├── services/       # API service layer
├── utils/          # Utility functions and hooks
└── App.jsx        # Main app component
```

### Backend Architecture
```
src/
├── controllers/    # Request handlers
├── routes/        # API routes
├── middleware/    # Auth and validation middleware
├── validators/    # Input validation
├── config/        # Configuration files
├── db/            # Database initialization and seeding
└── server.js      # Server entry point
```

## Database Schema

### Users Table
- `id` (Primary Key)
- `name` (VARCHAR 20-60 characters)
- `email` (VARCHAR, Unique)
- `password` (hashed)
- `address` (VARCHAR, optional)
- `role` (admin, user, store_owner)
- `created_at`, `updated_at`

### Stores Table
- `id` (Primary Key)
- `name` (VARCHAR 20-60 characters)
- `email` (VARCHAR, Unique)
- `address` (VARCHAR)
- `owner_id` (Foreign Key → users.id)
- `created_at`, `updated_at`

### Ratings Table
- `id` (Primary Key)
- `user_id` (Foreign Key → users.id)
- `store_id` (Foreign Key → stores.id)
- `rating` (Integer 1-5)
- `created_at`, `updated_at`
- `UNIQUE(user_id, store_id)` - Enforces one rating per user per store

## Folder Structure

```
roxiler-store-rating-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── db/
│   │   ├── app.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── .env.example
├── postman/
│   └── Store-Rating.postman_collection.json
├── README.md
├── .gitignore
└── .env.example
```

## Environment Variables

### Backend (.env)
```
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/store_rating_db
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## PostgreSQL Setup

### 1. Create Database

```bash
createdb store_rating_db
```

Or using psql:
```sql
CREATE DATABASE store_rating_db;
```

### 2. Verify Connection
```bash
psql -d store_rating_db -c "SELECT 1;"
```

## Installation & Setup

### Prerequisites
- Node.js v16 or higher
- npm v8 or higher
- PostgreSQL v12 or higher

### Step 1: Clone/Extract Project
```bash
unzip roxiler-store-rating-system.zip
cd roxiler-store-rating-system
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/store_rating_db
```

### Step 3: Database Initialization

```bash
# From backend directory

# Initialize database tables
npm run init-db

# Seed database with development data
npm run seed
```

### Step 4: Frontend Setup

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Verify VITE_API_BASE_URL points to backend
# VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

Server will run on `http://localhost:5000`

Health check endpoint: `http://localhost:5000/api/health`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

### Build Frontend for Production

```bash
cd frontend
npm run build
```

## Development Login Credentials

After running the seed script, use these credentials:

### Admin Account
- **Email:** admin@example.com
- **Password:** Password@123
- **Role:** Administrator

### Normal User Account
- **Email:** user1@example.com
- **Password:** Password@123
- **Role:** Normal User

### Store Owner Account
- **Email:** owner1@example.com
- **Password:** Password@123
- **Role:** Store Owner

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/change-password` - Change password (authenticated)

### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users (with search/sort)
- `GET /api/admin/users/:id` - Get user details
- `POST /api/admin/users` - Create new user
- `GET /api/admin/stores` - Get all stores (with search/sort)
- `POST /api/admin/stores` - Create new store

### Stores
- `GET /api/stores` - Get all stores (with search)
- `GET /api/stores/:id` - Get store details

### Ratings
- `POST /api/stores/:storeId/ratings` - Submit rating
- `PUT /api/stores/:storeId/ratings` - Update rating

### Store Owner
- `GET /api/owner/dashboard` - Get store dashboard
- `GET /api/owner/ratings` - Get store ratings

## Validation Rules

### Name
- Minimum: 20 characters
- Maximum: 60 characters

### Email
- Standard email format validation
- Must be unique in database

### Password
- Minimum: 8 characters
- Maximum: 16 characters
- Must contain at least 1 uppercase letter
- Must contain at least 1 special character (!@#$%^&* etc.)

### Address
- Maximum: 400 characters
- Optional field

### Rating
- Integer value
- Range: 1 to 5

## Security Practices

1. **Password Hashing:** All passwords are hashed using bcryptjs with salt rounds
2. **JWT Authentication:** Secure token-based authentication
3. **Input Validation:** Comprehensive validation on both frontend and backend
4. **SQL Injection Prevention:** Parameterized queries used throughout
5. **CORS Configuration:** Configured to only allow requests from trusted origins
6. **Role-Based Authorization:** Backend enforces role-based access control
7. **Environment Variables:** Sensitive data stored in .env files, not in code
8. **No Sensitive Data in Responses:** Passwords never returned from API

## Testing with Postman

### 1. Import Collection
- Open Postman
- Click "Import"
- Select `postman/Store-Rating.postman_collection.json`

### 2. Set Environment Variables
- Click "Manage Environments" (gear icon)
- Create new environment or edit existing
- Set `BASE_URL` = `http://localhost:5000/api`
- Login and copy token, set `TOKEN` variable

### 3. Run Requests
- Select environment from dropdown
- Run any request in the collection
- Postman will automatically use BASE_URL and TOKEN variables

## How to Test All Features

### Admin Testing
1. Login with admin credentials
2. Navigate to Dashboard (view statistics)
3. Go to Users page (search, filter, sort)
4. Click "View Details" on a user
5. Go to Stores page and create a new store
6. Change password

### Normal User Testing
1. Signup with new account (ensure name is 20+ characters)
2. Browse stores in the Stores page
3. Search stores by name
4. Submit a rating for a store
5. Modify the rating
6. Change password
7. Logout

### Store Owner Testing
1. Login with store owner credentials
2. View Dashboard (store info, ratings)
3. View list of ratings from users
4. Change password
5. Logout

## Common Issues & Solutions

### Database Connection Error
- Ensure PostgreSQL is running
- Check DATABASE_URL in backend .env file
- Verify database exists: `createdb store_rating_db`

### Port Already in Use
- Backend: Change PORT in .env (default 5000)
- Frontend: Vite will auto-select next available port

### CORS Error
- Ensure CLIENT_URL in backend .env matches frontend URL
- Default: `http://localhost:5173`

### Token Expired
- Frontend automatically clears token and redirects to login
- Login again to get new token

### Database Already Initialized
- Clear all data before re-running seed: `npm run seed`
- Or delete and recreate database

## Validation & Testing Checklist

- [x] All imports and exports match correctly
- [x] No undefined variables or missing dependencies
- [x] Frontend builds successfully
- [x] Backend starts successfully
- [x] Database connection works
- [x] Authentication works (login/register)
- [x] JWT middleware protects routes
- [x] Role authorization works
- [x] Admin APIs function correctly
- [x] User APIs function correctly
- [x] Owner APIs function correctly
- [x] Rating creation works
- [x] Rating update works
- [x] Duplicate rating prevented
- [x] Average rating calculation correct
- [x] Search functionality works
- [x] Filtering works
- [x] Sorting works
- [x] Validation works (frontend & backend)
- [x] Password hashing works
- [x] Change password functionality works
- [x] Error handling comprehensive
- [x] Seed script creates data correctly
- [x] Postman collection matches APIs
- [x] README instructions complete
- [x] No hardcoded secrets
- [x] No broken imports
- [x] No console errors in production build

## Future Improvements

1. Add email verification for user registration
2. Implement password reset functionality
3. Add user profile editing
4. Implement store search by address
5. Add pagination to large datasets
6. Implement data export functionality
7. Add store image uploads
8. Implement review comments with ratings
9. Add analytics dashboards
10. Implement caching layer with Redis
11. Add real-time notifications
12. Implement API rate limiting

## Performance Considerations

- Indexes created on frequently queried columns (email, role, user_id, store_id)
- Parameterized queries prevent SQL injection
- JWT tokens reduce database queries for authentication
- React components optimized to prevent unnecessary re-renders
- API responses include only necessary data

## Support & Contact

This is a professional internship-level project. For questions or issues:
1. Review the README and API documentation
2. Check Postman collection for example requests
3. Review seed data for development examples
4. Check browser console for frontend errors
5. Check server terminal for backend errors

## License

This project is created for educational purposes as an internship coding challenge.

---

**Last Updated:** August 2026
**Version:** 1.0.0
