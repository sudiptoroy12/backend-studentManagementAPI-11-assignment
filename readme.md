# Student Management API

A backend REST API for managing students with user authentication and JWT-based protected routes.

This project was built using **Node.js, Express.js, MongoDB, Mongoose, bcryptjs, and JSON Web Token (JWT)**.

## Features

- User Registration
- Secure password hashing using bcryptjs
- User Login
- JWT Token generation
- JWT Authentication Middleware
- Protected Student Routes
- Create Student
- Get All Students
- Get Single Student
- Update Student
- Delete Student
- MongoDB database integration
- Request logging middleware
- JSON API responses

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token
- dotenv
- Postman

## Project Structure

```text
student-management-api/
│
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Student.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── db/
│   │   └── connectDB.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── README.md