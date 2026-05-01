🚀 Backend Assignment – Scalable REST API with Authentication & Role-Based Access

📌 Project Overview

This project is a full-stack web application built as part of a backend developer assignment. It demonstrates the design and implementation of a secure, scalable REST API with authentication, role-based access control, and a simple frontend interface for interaction.

The system allows users to register, log in, and manage tasks through protected APIs.

🛠️ Tech Stack

Backend
Node.js
Express.js
MongoDB + Mongoose
JWT Authentication
bcrypt (password hashing)
express-validator
Swagger (API documentation)
Frontend
React.js
Axios

🔐 Features

Authentication & Authorization
User Registration & Login
Password hashing using bcrypt
JWT-based authentication (stored in HTTP-only cookies)
Role-based access (User vs Admin)
Task Management (CRUD)
Create Task
Get Tasks (User-specific / Admin gets all)
Update Task
Delete Task
API Design
RESTful API structure
API versioning (/api/v1)
Centralized error handling
Input validation
Security
JWT token protection
Input validation & sanitization
Secure cookie handling

🌐 Frontend Features

Landing page with Login/Register options
User Registration & Login UI
Protected dashboard
Add/Delete tasks
Logout functionality
API integration using Axios

📂 Project Structure

backend-assignment = backend
frontend = UI
backend-assignment/
  ├── src/
  │   ├── config/
  │   ├── controllers/
  │   ├── middleware/
  │   ├── models/
  │   ├── routes/
  │   ├── docs/
  │   ├── app.js
  │   └── server.js

frontend/
  ├── src/
  │   ├── App.js
  │   ├── api.js
  │   └── App.css
⚙️ Setup Instructions
1️⃣ Clone Repository
git clone <your-repo-link>
cd backend-assignment
2️⃣ Backend Setup
cd backend
npm install

 👥 Role-Based Access Control

- Normal users can only view and manage their own tasks
- Admin users can view and manage all tasks across the system
- The frontend dynamically adapts based on user role:
  - Admin sees all tasks with user details
  - User sees only personal tasks

Create .env file:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/backend_assignment
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000

Run backend:

npm run dev
3️⃣ Frontend Setup
cd frontend
npm install
npm start

📬 API Endpoints

Auth Routes
POST /api/v1/auth/register
POST /api/v1/auth/login
GET /api/v1/auth/me
GET /api/v1/auth/logout

Task Routes (Protected)
GET /api/v1/tasks
POST /api/v1/tasks
GET /api/v1/tasks/:id
PUT /api/v1/tasks/:id
DELETE /api/v1/tasks/:id
📖 API Documentation

Swagger UI available at:

http://localhost:5000/api-docs

🧪 Postman Collection:
A Postman collection is included for testing all APIs.

⚡ Scalability & Design Considerations:

Modular MVC architecture for maintainability
Middleware-based authentication & validation
Easily extendable for new modules
Future improvements:
Redis caching for performance optimization
Microservices architecture
Load balancing
Docker-based deployment

🧠 Key Highlights

Secure authentication system
Role-based access control
Clean and modular backend structure
Full-stack integration with React frontend
Production-ready architecture foundation

📸 Screenshots

🔐 Register Page
![Register Page](./screenshots/registerpage.png)

🔐 login Page
![login Page](./screenshots/loginpage.png)

👤 User Dashboard
![User Dashboard](./screenshots/userdashboard.png)

👑 Admin Dashboard
![Admin Dashboard](./screenshots/admindashboard.png)

👑 First Page
![First Page](./screenshots/firstpage.png)

🧪 Postman Collection

The Postman collection for testing all APIs is included in the repository:

📂 `backend-assignment.postman_collection.json`

You can import it into Postman and test all endpoints directly.

🙌 Conclusion

This project demonstrates the ability to design and build a secure, scalable backend system with a functional frontend interface, following best practices in API development.

