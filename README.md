# SkillSwap – Peer-to-Peer Skill Exchange Platform

**GitHub Repository:** https://github.com/Rakhii17/Skill-Swap_Capstone

SkillSwap is a full-stack web application that connects people who want to learn new skills with people who can teach them. It provides a platform for users to share knowledge and exchange skills through a simple request-based system.

---

# Table of Contents

1. [Problem Statement](#a-problem-statement)
2. [Solution and Technology Stack](#b-solution--technology-stack)
3. [How to Run the Application](#c-how-to-run-the-application)
4. [Actors and User Roles](#d-actors--user-roles)
5. [Actor-Wise API Documentation](#e-actor-wise-api-documentation)
6. [Project Workflow](#project-workflow)
7. [Security and Validation](#security-and-validation)
8. [Future Enhancements](#future-enhancements)

---

# A. Problem Statement

In today's digital world, many people want to learn new skills but cannot always afford professional courses or personal trainers. At the same time, many individuals already possess useful skills that they can teach to others.

There is a need for a platform where people can connect with others who have complementary skills and exchange knowledge.

**SkillSwap** aims to solve this problem by providing a peer-to-peer platform where users can teach skills they know and learn skills they are interested in.

### Target Users

- Students who want to learn new technical or non-technical skills.
- Beginners looking for guidance from other learners.
- Individuals who want to share their knowledge.
- People interested in collaborative and community-based learning.

### Real-World Use Case

For example, one user knows Java and wants to learn Python, while another user knows Python and wants to learn Java. Both users can connect through SkillSwap and exchange their knowledge.

This creates a learning environment where users can teach and learn from each other.

---

# B. Solution & Technology Stack

## Proposed Solution

SkillSwap is a full-stack web application that allows users to create accounts, add skills they can teach or want to learn, explore skills shared by other users, and send skill exchange requests.

Users can manage incoming and outgoing requests and update the status of an exchange.

## Features Implemented

1. **User Registration:** New users can create an account.
2. **User Login:** Existing users can log in using their email and password.
3. **Password Hashing:** Passwords are securely hashed using bcrypt.
4. **JWT Authentication:** JSON Web Tokens are used to authenticate users.
5. **User Profile:** Authenticated users can access their profile.
6. **Add Skills:** Users can add skills they want to teach or learn.
7. **Explore Skills:** Users can view skills added by other users.
8. **Search Skills:** Users can search skills using keywords.
9. **Update Skills:** Users can update their own skill information.
10. **Delete Skills:** Users can delete their own skills.
11. **Send Exchange Requests:** Users can request an exchange with another user.
12. **Manage Requests:** Users can view incoming and outgoing exchange requests.
13. **Accept or Reject Requests:** The receiver can accept or reject a pending request.
14. **Complete Exchange:** Either participant can mark an accepted exchange as completed.
15. **Interactive Frontend:** The interface includes animated cards, buttons, notifications, statistics, floating background effects, and a dark mode toggle.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the frontend user interface |
| Vite | Frontend development server and build tool |
| Node.js | JavaScript runtime for backend |
| Express.js | Creating REST APIs |
| MongoDB | Storing application data |
| Mongoose | MongoDB object modeling |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Axios | Making API requests from frontend |
| React Router DOM | Frontend navigation |
| dotenv | Managing environment variables |
| CORS | Enabling frontend-backend communication |
| Git & GitHub | Version control and source code hosting |

## How Technologies Work Together

- React provides the user interface and displays application data.
- Axios sends HTTP requests from the frontend to the backend.
- Express handles API requests and responses.
- Node.js runs the backend application.
- MongoDB stores user, skill, and exchange information.
- Mongoose defines schemas and communicates with MongoDB.
- bcryptjs hashes passwords before storing them.
- JWT verifies the identity of authenticated users.
- dotenv stores configuration values such as the database connection string and JWT secret.

## Application Architecture

```text
             SkillSwap Application
                      |
          +-----------+-----------+
          |                       |
      Frontend                 Backend
       React                  Node.js
        Vite                  Express
          |                       |
        Axios  ------------> REST APIs
                                  |
                           Authentication
                               JWT
                                  |
                              Mongoose
                                  |
                              MongoDB
```

---

# C. How to Run the Application

## 1. Prerequisites

Install the following software:

- Node.js (LTS version recommended)
- npm (comes with Node.js)
- MongoDB Atlas account or local MongoDB installation
- Git
- Visual Studio Code (recommended)

Check whether Node.js and npm are installed:

```bash
node -v
npm -v
```

## 2. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/Rakhii17/Skill-Swap_Capstone.git
```

Move into the project directory:

```bash
cd Skill-Swap_Capstone
```

## 3. Project Structure

```text
Skill-Swap_Capstone/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── skillController.js
│   │   └── exchangeController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Skill.js
│   │   └── Exchange.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── skillRoutes.js
│   │   └── exchangeRoutes.js
│   │
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── index.html
│
└── README.md
```

*Note: This structure shows the main project files. Additional files may be present in the actual repository.*

## 4. Install Backend Dependencies

Open a terminal:

```bash
cd backend
npm install
```

## 5. Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

**Important:**

- Replace `your_mongodb_connection_string` with your MongoDB connection string.
- Replace `your_private_jwt_secret` with a private secret value.
- Never upload the actual `.env` file or secret credentials to GitHub.

## 6. Database Setup

SkillSwap uses MongoDB as its database.

You can use MongoDB Atlas or a local MongoDB installation.

For MongoDB Atlas:

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Configure database access credentials.
4. Allow your development IP address in Network Access.
5. Copy the MongoDB connection string.
6. Add the connection string to `MONGO_URI` in the backend `.env` file.

The application uses Mongoose to connect to MongoDB and manage database records.

## 7. Start the Backend Server

From the backend directory, run:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:5000
```

## 8. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

## 9. Start the Frontend

Run:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173/
```

## 10. Access the Application

Open the following URL in your browser:

**Frontend:** http://localhost:5173/

**Backend:** http://localhost:5000/

**Health Check:** http://localhost:5000/api/health

Keep both frontend and backend terminals running while using the application.

---

# D. Actors / User Roles

SkillSwap currently has one primary actor: **Registered User**.

The same user can act as both a skill provider and a skill learner depending on the exchange.

## 1. Registered User

A registered user can:

- Register and log in to the application.
- Access their profile.
- Add skills they can teach.
- Add skills they want to learn.
- Explore skills added by other users.
- Search for skills using keywords.
- Update or delete their own skills.
- Send exchange requests to other users.
- View incoming and outgoing exchange requests.
- Accept or reject incoming pending requests.
- Mark an accepted exchange as completed.

## 2. Skill Provider

A skill provider is a registered user who offers a skill to another user.

Responsibilities:

- Add skills with the `teach` type.
- Receive exchange requests from interested users.
- Accept or reject requests.
- Participate in the agreed skill exchange.

## 3. Skill Learner

A skill learner is a registered user who wants to learn a particular skill.

Responsibilities:

- Add skills with the `learn` type.
- Explore skills offered by other users.
- Send exchange requests.
- Track the status of requests.

**Note:** Skill Provider and Skill Learner are functional roles, not separate account types. A registered user can perform both roles.

---

# E. Actor-Wise API Documentation

**Base URL:**

```text
http://localhost:5000
```

### Authentication

Protected APIs require a valid JWT token in the Authorization header.

```text
Authorization: Bearer <JWT_TOKEN>
```

## Actor 1: Registered User

### 1. Register User

| Detail | Description |
|---|---|
| Method | POST |
| Endpoint | `/api/users/register` |
| Authentication | Not required |
| Purpose | Creates a new user account |

**Example Request:**

```json
{
  "name": "Rakhi",
  "email": "rakhi@example.com",
  "password": "your_password",
  "bio": "I enjoy learning programming."
}
```

**Expected Response (illustrative):**

```json
{
  "message": "User registered successfully"
}
```

### 2. Login User

| Detail | Description |
|---|---|
| Method | POST |
| Endpoint | `/api/users/login` |
| Authentication | Not required |
| Purpose | Authenticates an existing user |

**Example Request:**

```json
{
  "email": "rakhi@example.com",
  "password": "your_password"
}
```

**Expected Response (illustrative):**

```json
{
  "message": "Login successful",
  "token": "<JWT_TOKEN>"
}
```

The returned token is used to access protected APIs.

### 3. View User Profile

| Detail | Description |
|---|---|
| Method | GET |
| Endpoint | `/api/users/profile` |
| Authentication | Required |
| Purpose | Retrieves the authenticated user's profile |

**Example Request:**

```http
GET /api/users/profile
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (illustrative):**

```json
{
  "name": "Rakhi",
  "email": "rakhi@example.com"
}
```

---

## Actor 2: Skill Provider / Skill Learner

### 1. Add a Skill

| Detail | Description |
|---|---|
| Method | POST |
| Endpoint | `/api/skills` |
| Authentication | Required |
| Purpose | Adds a skill to the user's account |

**Example Request:**

```json
{
  "skillName": "Java",
  "description": "I can teach Java basics",
  "category": "Programming",
  "type": "teach",
  "level": "Beginner"
}
```

For a skill the user wants to learn, use `"type": "learn"`.

**Expected Response (illustrative):**

```json
{
  "message": "Skill added successfully"
}
```

### 2. View All Skills

| Detail | Description |
|---|---|
| Method | GET |
| Endpoint | `/api/skills` |
| Authentication | Not required |
| Purpose | Retrieves available skills |

**Example Request:**

```http
GET /api/skills
```

**Expected Response (illustrative):**

```json
[
  {
    "skillName": "Java",
    "description": "I can teach Java basics",
    "category": "Programming",
    "type": "teach",
    "level": "Beginner"
  }
]
```

### 3. Search Skills

| Detail | Description |
|---|---|
| Method | GET |
| Endpoint | `/api/skills/search?keyword=Java` |
| Authentication | Not required |
| Purpose | Searches skills by keyword |

**Example Request:**

```http
GET /api/skills/search?keyword=Java
```

**Expected Response (illustrative):**

```json
[
  {
    "skillName": "Java",
    "category": "Programming",
    "type": "teach",
    "level": "Beginner"
  }
]
```

### 4. Update Own Skill

| Detail | Description |
|---|---|
| Method | PUT |
| Endpoint | `/api/skills/:id` |
| Authentication | Required |
| Purpose | Updates a skill owned by the authenticated user |

**Example Request:**

```http
PUT /api/skills/SKILL_ID
Authorization: Bearer <JWT_TOKEN>
```

```json
{
  "skillName": "Advanced Java",
  "description": "I can teach Java programming concepts",
  "category": "Programming",
  "type": "teach",
  "level": "Advanced"
}
```

**Expected Response (illustrative):**

```json
{
  "message": "Skill updated successfully"
}
```

### 5. Delete Own Skill

| Detail | Description |
|---|---|
| Method | DELETE |
| Endpoint | `/api/skills/:id` |
| Authentication | Required |
| Purpose | Deletes a skill owned by the authenticated user |

**Example Request:**

```http
DELETE /api/skills/SKILL_ID
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (illustrative):**

```json
{
  "message": "Skill deleted successfully"
}
```

---

## Actor 3: Exchange Participants

### 1. Send Exchange Request

| Detail | Description |
|---|---|
| Method | POST |
| Endpoint | `/api/exchanges` |
| Authentication | Required |
| Purpose | Sends a skill exchange request to another user |

**Example Request:**

```json
{
  "receiver": "RECEIVER_USER_ID",
  "skillOffered": "OFFERED_SKILL_ID",
  "skillRequested": "REQUESTED_SKILL_ID",
  "message": "I can teach Java if you can teach Python."
}
```

**Expected Response (illustrative):**

```json
{
  "message": "Exchange request sent successfully"
}
```

The backend verifies that the offered skill belongs to the sender and the requested skill belongs to the receiver.

### 2. View My Exchange Requests

| Detail | Description |
|---|---|
| Method | GET |
| Endpoint | `/api/exchanges` |
| Authentication | Required |
| Purpose | Retrieves incoming and outgoing exchange requests |

**Example Request:**

```http
GET /api/exchanges
Authorization: Bearer <JWT_TOKEN>
```

**Expected Response (illustrative):**

```json
[
  {
    "status": "pending",
    "message": "I can teach Java if you can teach Python."
  }
]
```

### 3. Update Exchange Request Status

| Detail | Description |
|---|---|
| Method | PUT |
| Endpoint | `/api/exchanges/:id` |
| Authentication | Required |
| Purpose | Accepts, rejects, or completes an exchange |

**Example Request – Accept:**

```http
PUT /api/exchanges/EXCHANGE_ID
Authorization: Bearer <JWT_TOKEN>
```

```json
{
  "status": "accepted"
}
```

**Example Request – Reject:**

```json
{
  "status": "rejected"
}
```

**Example Request – Complete:**

```json
{
  "status": "completed"
}
```

**Expected Response (illustrative):**

```json
{
  "message": "Exchange request status updated successfully"
}
```

### Authorization Rules

- Only the receiver can accept or reject a pending request.
- Either participant can mark an accepted exchange as completed.
- Only valid status values are accepted: `accepted`, `rejected`, and `completed`.

---

## API Summary Table

| Actor | Method | Endpoint | Purpose |
|---|---|---|---|
| User | POST | `/api/users/register` | Register |
| User | POST | `/api/users/login` | Login |
| User | GET | `/api/users/profile` | View profile |
| Skill Provider/Learner | POST | `/api/skills` | Add skill |
| Skill Provider/Learner | GET | `/api/skills` | View all skills |
| Skill Provider/Learner | GET | `/api/skills/search?keyword=Java` | Search skills |
| Skill Provider/Learner | PUT | `/api/skills/:id` | Update own skill |
| Skill Provider/Learner | DELETE | `/api/skills/:id` | Delete own skill |
| Exchange Participant | POST | `/api/exchanges` | Send request |
| Exchange Participant | GET | `/api/exchanges` | View requests |
| Exchange Participant | PUT | `/api/exchanges/:id` | Update request status |

---

# Project Workflow

1. A new user registers on SkillSwap.
2. The user logs in and receives a JWT token.
3. The user adds skills they can teach or want to learn.
4. Other users explore or search available skills.
5. A user sends an exchange request by selecting the skill they offer and the skill they want.
6. The receiver views the incoming request.
7. The receiver accepts or rejects the request.
8. After an accepted exchange is completed, either participant can update its status to completed.

---

# Security and Validation

- Passwords are hashed using bcryptjs.
- JWT authentication protects private routes.
- Authentication middleware verifies tokens before allowing access.
- Users can update or delete only their own skills.
- Exchange requests are validated to ensure the selected skills belong to the correct users.
- Invalid exchange status changes are rejected.
- Environment variables are used to protect sensitive configuration.

---

# Future Enhancements

- Real-time chat between exchange participants.
- User ratings and reviews.
- Email notifications for exchange requests.
- Admin dashboard for platform management.
- Video sessions for online skill exchange.

---

# Conclusion

SkillSwap provides a platform for collaborative learning through skill exchange. It connects people who want to teach with people who want to learn and encourages knowledge sharing.

The project demonstrates full-stack application development using React, Node.js, Express.js, MongoDB, REST APIs, JWT authentication, and frontend-backend integration.

---

**GitHub Repository:** https://github.com/Rakhii17/Skill-Swap_Capstone
