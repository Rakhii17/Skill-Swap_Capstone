# SkillSwap â€“ Skill Exchange and Learning Platform

SkillSwap is a full-stack web application that helps people learn from one another by sharing skills, discovering learning opportunities, and arranging skill-exchange sessions. Users can offer skills they know, request skills they want to learn, manage exchange requests, schedule sessions, review completed exchanges, and create personal learning roadmaps.

---

## A. Problem Statement

### Problem

People often want to learn practical skills but may not have access to affordable learning resources, personal guidance, or a convenient way to connect with someone who already has the knowledge they need. At the same time, many people have useful skills that they could teach to others but lack a simple platform to share that knowledge through a mutual exchange.

Learning opportunities are also difficult to organize when learners and mentors have no shared place to manage requests, arrange sessions, and track their learning progress.

### Target Users

SkillSwap is intended for:

- Students who want to learn new academic, technical, or creative skills.
- Beginners who want guidance from people with practical experience.
- Individuals who want to teach skills they already know.
- Learners and skill-sharers interested in mutual, peer-to-peer learning.

### Real-World Use Case

For example, one user may know graphic design and want to learn Java. Another user may know Java and want to learn graphic design. They can discover each other's skills, send an exchange request, accept the request, schedule a learning session, and review the completed exchange.

### Why SkillSwap Is Needed

SkillSwap brings skill discovery, peer-to-peer exchange, session coordination, feedback, and personal learning progress into one application. It encourages collaborative learning and makes it easier for users to both teach and learn.

---

## B. Solution & Technology Stack

### Proposed Solution

SkillSwap provides a centralized platform where registered users can list skills they can teach or want to learn. Users can browse and search available skills, send exchange requests, manage incoming and outgoing requests, schedule sessions after an exchange is accepted, and leave feedback after an exchange is completed. The Learning Roadmap feature allows each user to create learning goals, divide them into milestones, and track completion progress.

### Implemented Features

1. **User Registration and Login** â€“ Users can create an account and log in. Passwords are hashed before storage, and successful login returns a JSON Web Token (JWT).
2. **User Profile** â€“ Authenticated users can view their profile information.
3. **Add and Manage Skills** â€“ Users can add skills they can teach or want to learn, and update or delete their own skill listings.
4. **Explore and Search Skills** â€“ Users can browse all listed skills and search by skill name, category, or description.
5. **Skill Exchange Requests** â€“ Users can send requests to exchange skills, view requests they sent or received, and accept or reject incoming pending requests.
6. **Exchange Completion** â€“ Participants can mark an accepted exchange as completed.
7. **Session Scheduling** â€“ Participants can schedule a session for an accepted exchange, provide a date, duration, and optional meeting link, and view their sessions.
8. **Session Status Management** â€“ Participants can change a session status to `scheduled`, `completed`, or `cancelled`.
9. **Ratings and Reviews API** â€“ The backend provides an endpoint for a participant to review the other participant after an exchange is completed, and a public endpoint to view reviews received by a user.
10. **Learning Roadmaps** â€“ Users can create personal learning roadmaps with a title, description, duration, and milestones. They can mark milestones complete or incomplete and delete their own roadmaps.
11. **Dashboard and Theme** â€“ The React interface provides dashboard sections for skills, requests, sessions, and roadmaps, along with a light/dark theme option.

### Technology Stack

| Layer / Purpose | Technology | How It Is Used |
|---|---|---|
| Frontend | React.js | Builds the interactive user interface and dashboard. |
| Frontend build tool | Vite | Runs the frontend development server and creates production builds. |
| Styling | CSS | Styles the authentication pages, dashboard, forms, cards, and responsive layouts. |
| API communication | Axios | Sends HTTP requests from the frontend to the backend. |
| Backend runtime | Node.js | Runs the server-side JavaScript application. |
| Backend framework | Express.js | Defines REST API routes and handles HTTP requests and responses. |
| Database | MongoDB Atlas / MongoDB | Stores users, skills, exchanges, sessions, reviews, and roadmaps. |
| Database ODM | Mongoose | Defines schemas, validates documents, and communicates with MongoDB. |
| Authentication | JSON Web Token (JWT) | Authenticates protected API requests using Bearer tokens. |
| Password security | bcryptjs | Hashes passwords during registration and compares passwords during login. |
| Cross-origin requests | CORS | Allows the frontend development server to communicate with the backend. |
| Development utility | Nodemon | Restarts the backend automatically when source files change. |
| Code editor | Visual Studio Code | Used for project development and debugging. |
| API testing | Postman / Thunder Client | Can be used to test backend endpoints. |
| Version control | Git | Tracks source-code changes. |
| Source hosting | GitHub | Hosts the project repository. |

### Application Architecture

```text
User's Browser
      |
      v
React + Vite Frontend
      |
      | Axios HTTP requests (/api)
      | JWT Bearer token for protected routes
      v
Node.js + Express Backend
      |
      | Mongoose
      v
MongoDB Database
  | Users
  | Skills
  | Exchanges
  | Sessions
  | Reviews
  | Roadmaps
```

The frontend handles the user interface. It sends requests to the Express backend through REST API endpoints. The backend validates requests, checks JWT authentication for protected routes, applies application logic, and uses Mongoose to read or write data in MongoDB.

---

## C. How to Run the Application

Follow these instructions to run SkillSwap on a local computer.

### 1. Prerequisites

Install the following software:

- **Node.js** (18 or later recommended)
- **npm** (installed with Node.js)
- **Git**
- **Visual Studio Code** or another code editor
- A **MongoDB Atlas** account and database cluster, or a locally running MongoDB server
- A web browser

Check Node.js and npm installation:

```bash
node -v
npm -v
```

### 2. Clone the GitHub Repository

```bash
git clone https://github.com/Rakhii17/Skill-Swap_Capstone.git
cd Skill-Swap_Capstone
```

If you downloaded the source ZIP instead of cloning, open the extracted `Skill-Swap-Capstone` folder. If the repository URL or folder name changes, use the current values shown on GitHub.

### 3. Configure the Backend

Open a terminal in the project root and move into the backend folder:

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` folder. Add the following variables with your own values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
JWT_SECRET=<your-long-random-secret>
```

Replace the placeholders with your MongoDB Atlas connection string and a strong private JWT secret. If using a local MongoDB server, set `MONGO_URI` to your local connection string, for example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/skillswap
```

**Important:** Never commit the real `.env` file, MongoDB password, or JWT secret to GitHub. Keep these values private. The backend loads environment variables through `dotenv` when `server.js` starts.

Start the backend:

```bash
npm run dev
```

The backend uses port `5000` by default. A successful startup should show a MongoDB connection message and the server port in the terminal.

### 4. Configure and Run the Frontend

Open a **second terminal** from the project root:

```bash
cd frontend
npm install
npm run dev
```

Vite normally starts the frontend at:

```text
http://localhost:5173
```

Open this URL in your browser. The frontend Axios configuration currently sends API requests to:

```text
http://localhost:5000/api
```

Make sure the backend is running before using features that require database access.

### 5. Backend URLs

| URL | Purpose |
|---|---|
| `http://localhost:5000` | Backend welcome endpoint |
| `http://localhost:5000/api/health` | Backend health check |
| `http://localhost:5000/api` | Base path for API routes |
| `http://localhost:5173` | Frontend application (default Vite URL) |

### 6. Running Both Parts

Keep two terminals open:

- Terminal 1: `backend` folder â†’ `npm run dev`
- Terminal 2: `frontend` folder â†’ `npm run dev`

To create a production frontend build, run this from the `frontend` folder:

```bash
npm run build
```

---

## D. Actors / User Roles

### 1. Registered User

The registered user is the main actor of SkillSwap. The default role stored in the User model is `user`.

**Responsibilities and permissions:**

- Register and log in to the application.
- View their own profile.
- Add skills they can teach or want to learn.
- Browse and search skills listed by users.
- Update or delete only their own skill listings.
- Send skill exchange requests to other users.
- View requests in which they are the sender or receiver.
- Accept or reject pending requests they receive.
- Mark an accepted exchange as completed when they participate in it.
- Schedule sessions for accepted exchanges in which they participate.
- View sessions associated with their own exchanges and update their session status.
- Submit a review for the other participant after an exchange is completed.
- View reviews received by a user.
- Create, view, update milestone completion, and delete their own learning roadmaps.

### 2. Admin Role (Model-Level Role)

The User schema includes an `admin` value in its `role` field, in addition to `user`. However, the current application routes do not define a separate admin dashboard or admin-only management endpoints. The documented application workflows are user-facing; the presence of the `admin` role in the schema should not be interpreted as a complete admin module.

### 3. Guest / Unauthenticated Visitor

A visitor who has not logged in can:

- Open the application.
- Register a new account.
- Log in to an existing account.
- Browse all public skill listings and use the public skill search endpoint.
- Check the backend health endpoint.

Protected operations require a valid JWT access token.

---

## E. Actor-Wise API Documentation

### Base URL

For local development:

```text
http://localhost:5000/api
```

### Authentication

The registration and login endpoints are public. Login returns a JWT token. For protected endpoints, include the token in the HTTP request header:

```http
Authorization: Bearer <JWT_TOKEN>
```

The backend `protect` middleware verifies the token and makes the decoded user information available to controllers. Requests without a token or with an invalid/expired token receive HTTP `401 Unauthorized`.

### E1. Guest / Public APIs

| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| GET | `/` | Welcome message from the backend. | Not required |
| GET | `/api/health` | Check backend health. | Not required |
| POST | `/api/users/register` | Register a new user. | Not required |
| POST | `/api/users/login` | Log in and receive a JWT. | Not required |
| GET | `/api/skills` | Browse all skill listings. | Not required |
| GET | `/api/skills/search?keyword=java` | Search skills by name, category, or description. | Not required |
| GET | `/api/reviews/:userId` | View reviews received by a user. | Not required |

#### 1. Register a User

**Request**

```http
POST /api/users/register
Content-Type: application/json
```

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "StrongPassword123"
}
```

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "<user_id>",
    "name": "Aarav Sharma",
    "email": "aarav@example.com"
  }
}
```

#### 2. Login

**Request**

```http
POST /api/users/login
Content-Type: application/json
```

```json
{
  "email": "aarav@example.com",
  "password": "StrongPassword123"
}
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "<JWT_TOKEN>",
  "user": {
    "id": "<user_id>",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "role": "user"
  }
}
```

#### 3. Browse Skills

**Request**

```http
GET /api/skills
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "count": 1,
  "skills": [
    {
      "_id": "<skill_id>",
      "skillName": "Java Programming",
      "description": "Can teach Java fundamentals and OOP.",
      "category": "Programming",
      "type": "teach",
      "level": "Intermediate",
      "user": {
        "_id": "<user_id>",
        "name": "Aarav Sharma",
        "email": "aarav@example.com"
      }
    }
  ]
}
```

#### 4. Search Skills

**Request**

```http
GET /api/skills/search?keyword=java
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "count": 1,
  "skills": [
    {
      "_id": "<skill_id>",
      "skillName": "Java Programming",
      "category": "Programming",
      "description": "Can teach Java fundamentals and OOP.",
      "type": "teach",
      "level": "Intermediate",
      "user": {
        "_id": "<user_id>",
        "name": "Aarav Sharma",
        "email": "aarav@example.com"
      }
    }
  ]
}
```

#### 5. View Reviews for a User

**Request**

```http
GET /api/reviews/<user_id>
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "reviews": [
    {
      "_id": "<review_id>",
      "exchange": "<exchange_id>",
      "reviewer": {
        "_id": "<reviewer_id>",
        "name": "Aarav Sharma"
      },
      "reviewee": "<user_id>",
      "rating": 5,
      "comment": "A helpful and friendly learning session."
    }
  ]
}
```

### E2. Authenticated User APIs

All endpoints in this section require:

```http
Authorization: Bearer <JWT_TOKEN>
```

#### User Profile

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/users/profile` | Get the logged-in user's profile (password is excluded). |

**Request**

```http
GET /api/users/profile
Authorization: Bearer <JWT_TOKEN>
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "user": {
    "_id": "<user_id>",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "bio": "Interested in programming and design.",
    "location": "India",
    "role": "user",
    "isActive": true
  }
}
```

#### Skills Management

| Method | Endpoint | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/skills` | Add a skill listing. | Logged-in user |
| PUT | `/api/skills/:id` | Update a skill listing. | Owner of the skill |
| DELETE | `/api/skills/:id` | Delete a skill listing. | Owner of the skill |

**Add skill request**

```http
POST /api/skills
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "skillName": "Graphic Design",
  "description": "Can teach design fundamentals and Canva.",
  "category": "Design",
  "type": "teach",
  "level": "Intermediate"
}
```

`type` accepts `teach` or `learn`. `level` accepts `Beginner`, `Intermediate`, or `Advanced`.

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "Skill added successfully",
  "skill": {
    "_id": "<skill_id>",
    "user": "<user_id>",
    "skillName": "Graphic Design",
    "description": "Can teach design fundamentals and Canva.",
    "category": "Design",
    "type": "teach",
    "level": "Intermediate"
  }
}
```

For update, send the fields to change to `PUT /api/skills/:id`. For delete, send `DELETE /api/skills/:id`. The backend checks ownership and returns `403 Forbidden` if a user attempts to modify another user's skill.

#### Skill Exchange Requests

| Method | Endpoint | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/exchanges` | Send an exchange request. | Logged-in user |
| GET | `/api/exchanges` | View requests sent or received by the logged-in user. | Logged-in user |
| PUT | `/api/exchanges/:id` | Accept, reject, or complete an exchange request. | Request participant; status rules apply |

**Send exchange request**

```http
POST /api/exchanges
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "receiver": "<receiver_user_id>",
  "skillOffered": "<my_skill_id>",
  "skillRequested": "<other_user_skill_id>",
  "message": "I would like to exchange skills!"
}
```

The offered skill must belong to the logged-in sender, and the requested skill must belong to the receiver.

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "Exchange request sent",
  "exchange": {
    "_id": "<exchange_id>",
    "sender": "<sender_user_id>",
    "receiver": "<receiver_user_id>",
    "skillOffered": "<my_skill_id>",
    "skillRequested": "<other_user_skill_id>",
    "message": "I would like to exchange skills!",
    "status": "pending"
  }
}
```

**Update request status**

```http
PUT /api/exchanges/<exchange_id>
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "status": "accepted"
}
```

Allowed status values are `accepted`, `rejected`, and `completed`. The receiver can accept or reject a pending request. Either participant can mark an accepted request as completed.

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "message": "Request status updated",
  "request": {
    "_id": "<exchange_id>",
    "sender": "<sender_user_id>",
    "receiver": "<receiver_user_id>",
    "status": "accepted"
  }
}
```

#### Session Scheduling

| Method | Endpoint | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/sessions` | Schedule a session for an accepted exchange. | Participant in the exchange |
| GET | `/api/sessions` | View sessions associated with the logged-in user's exchanges. | Logged-in user |
| PATCH | `/api/sessions/:id` | Change a session status. | Participant in the exchange |

**Create a session**

```http
POST /api/sessions
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "exchange": "<accepted_exchange_id>",
  "date": "2026-12-15T10:30:00.000Z",
  "duration": 60,
  "meetingLink": "https://example.com/meeting"
}
```

The exchange must exist, have `accepted` status, and include the logged-in user as sender or receiver. Duration is in minutes; the backend defaults it to 60 when omitted. The meeting link is optional.

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "Session scheduled successfully",
  "session": {
    "_id": "<session_id>",
    "exchange": "<accepted_exchange_id>",
    "date": "2026-12-15T10:30:00.000Z",
    "duration": 60,
    "meetingLink": "https://example.com/meeting",
    "status": "scheduled"
  }
}
```

**Update session status**

```http
PATCH /api/sessions/<session_id>
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "status": "completed"
}
```

Allowed status values are `scheduled`, `completed`, and `cancelled`. Only a participant in the associated exchange can update the session.

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "message": "Session status updated successfully",
  "session": {
    "_id": "<session_id>",
    "exchange": "<accepted_exchange_id>",
    "status": "completed"
  }
}
```

#### Ratings and Reviews

| Method | Endpoint | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/reviews` | Submit a review for the other participant. | Participant in a completed exchange |
| GET | `/api/reviews/:userId` | View reviews received by a user. | Public |

**Add a review**

```http
POST /api/reviews
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "exchange": "<completed_exchange_id>",
  "reviewee": "<other_participant_user_id>",
  "rating": 5,
  "comment": "A helpful and friendly learning experience."
}
```

The exchange must be completed. The reviewer must be one of its participants, the reviewee must be the other participant, and a user can submit only one review for the same exchange. The rating is stored on a 1â€“5 scale.

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "Review added successfully",
  "review": {
    "_id": "<review_id>",
    "exchange": "<completed_exchange_id>",
    "reviewer": "<reviewer_user_id>",
    "reviewee": "<other_participant_user_id>",
    "rating": 5,
    "comment": "A helpful and friendly learning experience."
  }
}
```

#### Learning Roadmaps

| Method | Endpoint | Purpose | Authorization |
|---|---|---|---|
| POST | `/api/roadmaps` | Create a personal learning roadmap. | Logged-in user |
| GET | `/api/roadmaps` | Get the logged-in user's roadmaps. | Logged-in user |
| PATCH | `/api/roadmaps/:id/milestones/:milestoneId` | Mark a milestone complete or incomplete. | Owner of the roadmap |
| DELETE | `/api/roadmaps/:id` | Delete a roadmap. | Owner of the roadmap |

**Create a roadmap**

```http
POST /api/roadmaps
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "title": "Learn Java in 30 Days",
  "description": "Learn Java fundamentals and object-oriented programming.",
  "duration": 30,
  "milestones": [
    { "title": "Learn Java basics" },
    { "title": "Practice loops and conditions" },
    { "title": "Learn arrays and strings" },
    { "title": "Understand OOP concepts" },
    { "title": "Build a mini project" }
  ]
}
```

**Successful response â€“ HTTP 201**

```json
{
  "success": true,
  "message": "Roadmap created successfully",
  "roadmap": {
    "_id": "<roadmap_id>",
    "user": "<user_id>",
    "title": "Learn Java in 30 Days",
    "description": "Learn Java fundamentals and object-oriented programming.",
    "duration": 30,
    "milestones": [
      {
        "_id": "<milestone_id>",
        "title": "Learn Java basics",
        "completed": false
      }
    ]
  }
}
```

**Update milestone completion**

```http
PATCH /api/roadmaps/<roadmap_id>/milestones/<milestone_id>
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

```json
{
  "completed": true
}
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "message": "Milestone updated successfully",
  "roadmap": {
    "_id": "<roadmap_id>",
    "milestones": [
      {
        "_id": "<milestone_id>",
        "title": "Learn Java basics",
        "completed": true
      }
    ]
  }
}
```

**Delete a roadmap**

```http
DELETE /api/roadmaps/<roadmap_id>
Authorization: Bearer <JWT_TOKEN>
```

**Successful response â€“ HTTP 200**

```json
{
  "success": true,
  "message": "Roadmap deleted successfully"
}
```

### Common HTTP Status Codes

| Status Code | Meaning | Example |
|---|---|---|
| 200 | OK | A profile, list, or resource was retrieved or updated successfully. |
| 201 | Created | A user, skill, exchange request, session, review, or roadmap was created. |
| 400 | Bad Request | Required information is missing or a supplied value/status is invalid. |
| 401 | Unauthorized | JWT token is missing, invalid, or expired. |
| 403 | Forbidden | The authenticated user is not allowed to perform the requested action. |
| 404 | Not Found | The requested resource or API route does not exist. |
| 500 | Internal Server Error | An unexpected server-side error occurred. |

---

## Project Folder Structure

```text
Skill-Swap-Capstone/
â”‚
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â””â”€â”€ db.js
â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ exchangeController.js
â”‚   â”‚   â”œâ”€â”€ healthController.js
â”‚   â”‚   â”œâ”€â”€ reviewController.js
â”‚   â”‚   â”œâ”€â”€ roadmapController.js
â”‚   â”‚   â”œâ”€â”€ sessionController.js
â”‚   â”‚   â”œâ”€â”€ skillController.js
â”‚   â”‚   â””â”€â”€ userController.js
â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â””â”€â”€ authMiddleware.js
â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â”œâ”€â”€ Exchange.js
â”‚   â”‚   â”œâ”€â”€ Review.js
â”‚   â”‚   â”œâ”€â”€ Roadmap.js
â”‚   â”‚   â”œâ”€â”€ Session.js
â”‚   â”‚   â”œâ”€â”€ Skill.js
â”‚   â”‚   â””â”€â”€ User.js
â”‚   â”œâ”€â”€ routes/
â”‚   â”‚   â”œâ”€â”€ exchangeRoutes.js
â”‚   â”‚   â”œâ”€â”€ healthRoutes.js
â”‚   â”‚   â”œâ”€â”€ reviewRoutes.js
â”‚   â”‚   â”œâ”€â”€ roadmapRoutes.js
â”‚   â”‚   â”œâ”€â”€ sessionRoutes.js
â”‚   â”‚   â”œâ”€â”€ skillRoutes.js
â”‚   â”‚   â””â”€â”€ userRoutes.js
â”‚   â”œâ”€â”€ .env                 # Local secrets; do not commit
â”‚   â”œâ”€â”€ package.json
â”‚   â”œâ”€â”€ app.js
â”‚   â””â”€â”€ server.js
â”‚
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ public/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ assets/
â”‚   â”‚   â”œâ”€â”€ services/
â”‚   â”‚   â”‚   â””â”€â”€ api.js
â”‚   â”‚   â”œâ”€â”€ App.jsx
â”‚   â”‚   â”œâ”€â”€ App.css
â”‚   â”‚   â”œâ”€â”€ index.css
â”‚   â”‚   â””â”€â”€ main.jsx
â”‚   â”œâ”€â”€ index.html
â”‚   â””â”€â”€ package.json
â”‚
â””â”€â”€ README.md
```

---

## Security Notes

- Passwords are hashed using `bcryptjs`; plain-text passwords are not stored.
- Protected API routes use JWT authentication through the `protect` middleware.
- Skill, roadmap, exchange, session, and review controllers check relevant ownership or participant rules before allowing sensitive actions.
- Keep `.env` out of version control. Never publish database credentials or JWT secrets.
- Use strong, private values for `MONGO_URI` and `JWT_SECRET` in any deployed environment.

---

## Future Enhancements

Possible future improvements include a dedicated administrator dashboard, a review and rating interface in the frontend, email notifications for exchange requests and scheduled sessions, real-time chat, calendar integration, and deployment of the frontend and backend to production hosting services.

---

## Repository

GitHub: [SkillSwap â€“ Capstone Project](https://github.com/Rakhii17/Skill-Swap_Capstone)

---

## Conclusion

SkillSwap demonstrates a full-stack peer-to-peer learning platform built with React, Node.js, Express, MongoDB, and JWT authentication. It brings together skill discovery, exchange requests, session scheduling, reviews, and milestone-based learning roadmaps to support collaborative learning and knowledge sharing.