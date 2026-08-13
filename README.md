# ⭐ Store Rating System

A full-stack web application that allows users to discover stores, submit ratings, and manage store reviews with secure **role-based access control**.

Built for a Full-Stack Developer Coding Challenge.

---

## 🚀 Live Demo

**Frontend:** https://roxiler-store-rating-system.vercel.app

**Backend API:** https://roxiler-store-rating-system.onrender.com

---

## ✨ Features

### 👨‍💼 System Administrator
- Dashboard with users, stores and ratings statistics
- Create users and stores
- Manage Admin and Normal Users
- Search, filter and sort users
- Search and sort stores
- View detailed user information

### 👤 Normal User
- Sign up and login
- Browse all stores
- Search stores
- View overall ratings
- Submit ratings from **1–5**
- Modify submitted ratings
- Change password

### 🏪 Store Owner
- Dedicated dashboard
- View average store rating
- View customers who submitted ratings
- View individual ratings
- Change password

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL / Neon |
| Authentication | JWT |
| Password Security | bcryptjs |
| API Communication | Axios |
| Testing | Postman |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

---

## 🏗️ Architecture

```text
┌─────────────────────┐
│    React + Vite     │
│      Frontend       │
└──────────┬──────────┘
           │
           │ HTTPS / REST API
           ▼
┌─────────────────────┐
│   Node + Express    │
│       Backend       │
└──────────┬──────────┘
           │
           │ SQL
           ▼
┌─────────────────────┐
│  PostgreSQL / Neon  │
│      Database       │
└─────────────────────┘
```

---

## 🔐 Authentication & Security

The application implements secure authentication and role-based authorization.

| Security Feature | Implementation |
|---|---|
| Authentication | JWT |
| Authorization | Role-Based Access Control |
| Password Security | bcryptjs |
| API Security | Protected Routes |
| Input Security | Backend Validation |
| Database Security | Parameterized SQL Queries |
| CORS | Configured |
| Secrets | Environment Variables |
| Password Exposure | Never returned in API responses |

---

## 🗄️ Database Design

The application uses **PostgreSQL** with three core entities.

```text
                    ┌─────────────┐
                    │    Users    │
                    └──────┬──────┘
                           │
                ┌──────────┴──────────┐
                ▼                     ▼
        ┌──────────────┐      ┌──────────────┐
        │    Stores    │      │   Ratings    │
        └──────────────┘      └──────────────┘
```

### Users

| Field | Description |
|---|---|
| `id` | Primary Key |
| `name` | User name |
| `email` | Unique email |
| `password` | Hashed password |
| `address` | User address |
| `role` | admin / user / store_owner |

### Stores

| Field | Description |
|---|---|
| `id` | Primary Key |
| `name` | Store name |
| `email` | Store email |
| `address` | Store address |
| `owner_id` | Store Owner reference |

### Ratings

| Field | Description |
|---|---|
| `id` | Primary Key |
| `user_id` | User reference |
| `store_id` | Store reference |
| `rating` | Rating from 1–5 |

> **Database Constraint:** `UNIQUE(user_id, store_id)` ensures that a user can rate a store only once.

---

## 🔌 REST API

### 🔑 Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register normal user |
| `POST` | `/api/auth/login` | User login |
| `POST` | `/api/auth/change-password` | Change password |

### 👨‍💼 Administrator

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/admin/dashboard` | Dashboard statistics |
| `GET` | `/api/admin/users` | List/search users |
| `GET` | `/api/admin/users/:id` | User details |
| `POST` | `/api/admin/users` | Create user |
| `GET` | `/api/admin/stores` | List/search stores |
| `POST` | `/api/admin/stores` | Create store |

### 🏪 Stores & Ratings

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/stores` | List stores |
| `GET` | `/api/stores/:id` | Store details |
| `POST` | `/api/stores/:storeId/ratings` | Submit rating |
| `PUT` | `/api/stores/:storeId/ratings` | Update rating |

### 🏪 Store Owner

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/owner/dashboard` | Store dashboard |
| `GET` | `/api/owner/ratings` | Store ratings |

---

## ✅ Validation

Validation is implemented on both the **frontend and backend**.

| Field | Validation Rule |
|---|---|
| **Name** | 20–60 characters |
| **Email** | Valid email format |
| **Password** | 8–16 characters |
| **Password** | At least 1 uppercase character |
| **Password** | At least 1 special character |
| **Address** | Maximum 400 characters |
| **Rating** | Integer between 1–5 |

---

## 💻 Local Development

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Saniya2701/roxiler-store-rating-system.git
cd roxiler-store-rating-system
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run init-db
npm run seed
npm start
```

Backend:

**http://localhost:5000**

Health Check:

**http://localhost:5000/api/health**

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

**http://localhost:5173**

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| 👨‍💼 Admin | `saniya.mane@example.com` | `Saniya@Admin123` |
| 🏪 Store Owner | `rahul.patil@example.com` | `Rahul@Store123` |
| 👤 Normal User | `aarav.sharma@example.com` | `Aarav@User123` |

> **Note:** Public signup intentionally creates **Normal User** accounts. Admin and Store Owner accounts are managed through authorized functionality.

---

## 🧪 Testing

A Postman collection is included in the repository:

```text
postman/
└── Store-Rating.postman_collection.json
```



## 📂 Project Structure

```text
roxiler-store-rating-system/
│
├── backend/
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── middleware/
│       ├── validators/
│       ├── db/
│       └── server.js
│
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── services/
│       ├── context/
│       └── App.jsx
│
├── postman/
│   └── Store-Rating.postman_collection.json
│
├── README.md
└── .gitignore
```

---

## 🌐 Production Deployment

The application uses a cloud-based three-tier architecture:

```text
                  👤 USER
                    │
                    ▼
          ┌──────────────────┐
          │      Vercel      │
          │  React Frontend  │
          └────────┬─────────┘
                   │
                   │ HTTPS / REST API
                   ▼
          ┌──────────────────┐
          │      Render      │
          │ Node + Express   │
          │      Backend     │
          └────────┬─────────┘
                   │
                   │ PostgreSQL
                   ▼
          ┌──────────────────┐
          │      Neon        │
          │    PostgreSQL    │
          └──────────────────┘
```

| Component | Platform |
|---|---|
| 🌐 Frontend | **Vercel** |
| ⚙️ Backend | **Render** |
| 🗄️ Database | **Neon PostgreSQL** |

### 🔗 Live Application

**Frontend:**  
https://roxiler-store-rating-system.vercel.app

**Backend:**  
https://roxiler-store-rating-system.onrender.com

---

## 👩‍💻 Author

### Saniya Mane

**B.Tech Computer Science & Engineering**

`React.js` • `Node.js` • `Express.js` • `PostgreSQL` • `REST APIs`

🔗 **GitHub:**  
https://github.com/Saniya2701

---

<div align="center">

### ⭐ Store Rating System

**Built with React, Node.js, Express.js & PostgreSQL**

*Designed with a focus on clean architecture, security and maintainability.*

</div>
