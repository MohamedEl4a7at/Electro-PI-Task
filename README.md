# Project & Task Management API

A RESTful API for managing projects and tasks, with JWT authentication and role-based access control. Built with Node.js, Express, TypeScript, and MongoDB.

## Features

- User registration & login with JWT authentication
- CRUD for projects (scoped to the authenticated user)
- CRUD for tasks nested under projects
- Filter tasks by status and priority
- Pagination & sorting on all list endpoints
- Role-based access control (admin / member)
- Input validation with express-validator
- Centralized error handling with consistent HTTP status codes
- Postman collection included (`postman_collection.json`)
- Docker Compose setup for one-command local startup
- Jest unit tests with coverage

## Tech Stack

| Category   | Technology        |
|------------|-------------------|
| Runtime    | Node.js (v18+)    |
| Language   | TypeScript        |
| Framework  | Express.js        |
| Database   | MongoDB           |
| ODM        | Mongoose          |
| Auth       | JWT + bcrypt      |
| Validation | express-validator |
| Testing    | Jest + ts-jest    |

## Project Structure

```
src/
├── @types/          # Express Request augmentation (req.user)
├── __tests__/       # Jest unit tests
├── config/          # database.ts
├── controllers/     # Thin — extract, call service, respond
├── middleware/      # asyncHandler, requireAuth, requireRole
├── models/          # Mongoose schemas + interfaces + enums
├── routes/          # Express routers
├── seeders/         # Database seed script
├── services/        # Business logic (one file per domain)
└── utils/
    ├── responses/   # ApiResponse, ApiError, errorHandler
    ├── validations/ # express-validator schemas
    └── serviceResult.ts
```

**Request flow:** `Request → Helmet/CORS/Morgan → Route → requireAuth → Validation → Controller → Service → Model → ApiResponse`

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local installation or MongoDB Atlas)

### Installation

```bash
git clone <repo-url>
cd project-task-api
npm install
cp .env.example .env   # fill in your values
```

### Environment Variables

Create a `.env` file from `.env.example`:

| Variable       | Description                     | Example                              |
|----------------|---------------------------------|--------------------------------------|
| PORT           | Server port                     | 3000                                 |
| MONGODB_URL    | MongoDB connection string       | mongodb://localhost:27017/electro-pi |
| JWT_SECRET     | Secret used to sign JWTs        | your_jwt_secret_here                 |
| JWT_EXPIRES_IN | Token lifetime                  | 10d                                  |
| NODE_ENV       | Environment                     | development                          |

### Running Locally

```bash
npm run dev      # development — ts-node-dev with hot reload
npm run build    # compile TypeScript to dist/
npm start        # run compiled build (requires npm run build first)
npm run seed     # seed the database with sample data
npm test         # run Jest unit tests with coverage
```

### Running with Docker

```bash
docker compose up --build
```

This starts both the API and a MongoDB container. No local MongoDB install needed.

To seed the database after the containers are up:

```bash
docker compose exec api npm run seed
```

## API Documentation

A Postman collection is included at `postman_collection.json`. Import it into Postman and set the `baseUrl` collection variable to `http://localhost:3000/api/v1`.

The Login and Register requests automatically save the JWT token to the `token` variable. Create Project and Create Task automatically save `projectId` and `taskId`. All saved responses show real API output.

## Endpoints

```
POST   /api/v1/auth/register
POST   /api/v1/auth/login

GET    /api/v1/projects                          list user's projects (paginated)
POST   /api/v1/projects                          create project
GET    /api/v1/projects/:id                      get one project
PUT    /api/v1/projects/:id                      update project
DELETE /api/v1/projects/:id                      delete project (cascades to tasks)

GET    /api/v1/projects/:projectId/tasks         list tasks (paginated + filterable)
POST   /api/v1/projects/:projectId/tasks         create task
GET    /api/v1/projects/:projectId/tasks/:id     get one task
PUT    /api/v1/projects/:projectId/tasks/:id     update task
DELETE /api/v1/projects/:projectId/tasks/:id     delete task

GET    /api/v1/users                             list all users — admin only
```

All endpoints except `/auth/register` and `/auth/login` require a `Bearer <token>` header.

### Query Parameters (list endpoints)

| Parameter | Default   | Description                                      |
|-----------|-----------|--------------------------------------------------|
| page      | 1         | Page number (1-indexed)                          |
| limit     | 10        | Items per page (max 50)                          |
| sortBy    | createdAt | Projects: `createdAt` `updatedAt` `title` `status` · Tasks: same + `priority` `dueDate` |
| sortOrder | desc      | `asc` or `desc`                                  |
| status    | —         | Tasks only: `pending` \| `inProgress` \| `done`  |
| priority  | —         | Tasks only: `low` \| `medium` \| `high`          |

## Seed Data

Running `npm run seed` drops and recreates collections with sample data:

| Role   | Email              | Password    |
|--------|--------------------|-------------|
| admin  | admin@example.com  | password123 |
| member | member@example.com | password123 |

## Implementation Notes

- **Service result contract:** Services never touch `req`/`res` and never throw. They return plain data on success or `{ error, key }` on failure. Controllers use `isServiceError()` to distinguish and translate to HTTP responses.
- **Task ownership:** Every task operation first verifies the parent project belongs to the authenticated user (`ensureProjectOwnership`) before scoping to `projectId`. A user cannot access tasks under another user's project.
- **Cascade delete:** Deleting a project hard-deletes all its tasks.
- **TypeScript strict mode** is enabled throughout. No implicit `any`, all function signatures typed, discriminated union returns narrowed with type guards.
