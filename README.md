# CampusHub 🎓

CampusHub is a full-stack campus management and student engagement platform designed to bring important campus activities and services into one centralized application.

The project currently includes a React frontend and a Node.js/Express backend connected to MongoDB, with authentication and multiple campus-related modules.

---

## 🚀 Current Features

### 🔐 Authentication

* Student/user signup
* User login
* Password hashing using bcrypt
* JWT-based authentication
* Protected backend routes
* Role-based admin authorization

---

### 📊 Dashboard

* Student dashboard
* Admin dashboard
* Campus-related data and activity overview
* Charts and visual data representation

---

### 📢 Notices

* View campus notices
* Create notices through the backend API
* Notice data stored in MongoDB

---

### 📅 Events

* View available campus events
* Create events (admin only)
* Register for events
* View registrations for the logged-in student

---

### 🔍 Lost & Found

* View lost and found items
* Create lost/found reports
* Store item details in MongoDB

---

### 🛠 Issue Reporting

* Report campus-related issues
* View reported issues
* Update issue status (admin only)
* Protected access using JWT authentication

---

### 👤 User Features

* User profile page
* Notifications page
* Settings page
* Protected application routes
* Authentication-based navigation

---

## 🧰 Tech Stack

### Frontend

* React
* Vite
* React Router
* Chart.js
* React Chart.js 2
* Lucide React
* JWT Decode
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Tokens
* bcryptjs
* dotenv
* CORS

### Development Tools

* Nodemon
* Oxlint
* npm

---

## 📁 Project Structure

```text
campushub/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── eventController.js
│   │   ├── issueController.js
│   │   ├── lostFoundController.js
│   │   └── noticeController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── EventRegistration.js
│   │   ├── Issue.js
│   │   ├── LostFound.js
│   │   └── Notice.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── eventRoutes.js
│   │   ├── issueRoutes.js
│   │   ├── lostFoundRoutes.js
│   │   ├── noticeRoutes.js
│   │   └── testAuthRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation and Setup

## 1. Clone the Repository

```bash
git clone <your-repository-url>
cd campushub
```

---

## 2. Install Frontend Dependencies

From the project root:

```bash
npm install
```

---

## 3. Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

⚠️ Do not upload your actual `.env` file to GitHub.

---

# ▶️ Running the Project

## Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

The backend runs using Nodemon during development.

---

## Start the Frontend

Open another terminal from the project root:

```bash
npm run dev
```

Vite will provide the local frontend URL in the terminal.

---

# 🔗 Backend API Modules

The backend currently contains API routes for:

| Module              | Functionality                        |
| ------------------- | ------------------------------------ |
| Authentication      | Signup and login                     |
| Events              | Create, view and register for events |
| Issues              | Create, view and update issue status |
| Lost & Found        | Create and view lost/found reports   |
| Notices             | Create and view campus notices       |
| Authentication Test | Protected user route testing         |

---

# 🔒 Authentication and Authorization

CampusHub currently uses:

* Password hashing with `bcryptjs`
* JWT-based authentication
* Protected API routes
* Admin-only middleware for selected operations

Examples of protected functionality include:

* Event registration
* Issue reporting
* Updating issue status
* Creating lost and found reports
* Admin-only event creation

---

# 🗺️ Current Development Status

## Completed

* [x] React frontend setup
* [x] Node.js and Express backend
* [x] MongoDB and Mongoose integration
* [x] User authentication
* [x] JWT authorization
* [x] Admin authorization middleware
* [x] Event module
* [x] Event registration system
* [x] Lost & Found module
* [x] Issue reporting module
* [x] Issue status updates
* [x] Notice module
* [x] Student dashboard
* [x] Admin dashboard
* [x] Protected frontend routes
* [x] API service integration
* [x] Git and GitHub version control

## Planned Improvements

* [ ] Complete frontend-to-backend integration testing for every module
* [ ] Improve admin management capabilities
* [ ] Notification system integration
* [ ] File/image upload support
* [ ] Search and filtering
* [ ] Improved profile management
* [ ] Better error handling and validation
* [ ] Deployment of frontend and backend
* [ ] Production environment configuration
* [ ] Automated testing

---

# 👨‍💻 Development

CampusHub is currently being developed as a full-stack engineering project.

The project follows a separated frontend and backend architecture:

```text
React Frontend
      ↓
REST API
      ↓
Node.js + Express Backend
      ↓
MongoDB Database
```

---

# 📌 Version

**Current Version: 1.0.6**

This version represents the current GitHub-initialized version of the CampusHub project with the implemented frontend structure and backend modules.

---

# 🔐 Security Note

Never commit the following files to GitHub:

```text
.env
node_modules/
backend/node_modules/
```

Sensitive values such as MongoDB connection strings and JWT secrets should always remain inside local environment variables.

---

## 📄 License

This project is currently intended for educational and development purposes.
