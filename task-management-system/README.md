# Task Management System

A beginner-friendly full-stack Task Management System built with **Node.js, Express.js, MongoDB, Mongoose, HTML, CSS and JavaScript**. The backend exposes a REST API. The frontend provides a small dashboard to create, view, edit, delete, search and filter tasks.

## Features

- Create, view, update and delete tasks (CRUD).
- Task title, description, status, priority and optional deadline.
- Default status: `Pending`; default priority: `Medium`.
- Search by title (case-insensitive).
- Filter by status and priority.
- Sort by newest, oldest or due date.
- Task summary counts: total, pending, in progress and completed.
- Pagination through `page` and `limit` query parameters.
- Mongoose schema validation and centralized error handling.
- Simple responsive browser interface.
- Postman collection included in `postman/`.

## Technology stack

- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Environment configuration: dotenv
- Frontend: HTML5, CSS3, vanilla JavaScript
- API testing: Postman

## Project structure

```text
task-management-system/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── postman/
│   └── Task-Management-System.postman_collection.json
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Requirements

Install:
1. Node.js (LTS version)
2. MongoDB Community Server running locally, or a MongoDB Atlas cluster
3. Postman (for API testing)

Check Node and npm:

```bash
node -v
npm -v
```

## Setup and run

1. Extract the ZIP file and open the `task-management-system` folder in VS Code.
2. Open the VS Code terminal in the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file by copying `.env.example`. On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

5. Open `.env` and set your MongoDB connection string.

For local MongoDB:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task_management
NODE_ENV=development
```

For MongoDB Atlas, replace the URI with your own Atlas connection string. Do not share the URI or commit `.env` to GitHub.

6. Start the server:

```bash
npm run dev
```

If Nodemon is not needed, use:

```bash
npm start
```

7. Open the frontend in your browser:

```text
http://localhost:5000
```

The API status endpoint is `http://localhost:5000/`.

> MongoDB must be running and reachable before starting the server. If the connection fails, check the MongoDB service, URI, network access and Atlas database user credentials.

## Database model

Each task contains:

| Field | Type | Details |
|---|---|---|
| `_id` | ObjectId | Automatically generated |
| `title` | String | Required, 2–120 characters |
| `description` | String | Optional |
| `status` | String | Pending, In Progress, Completed |
| `priority` | String | Low, Medium, High |
| `dueDate` | Date | Optional |
| `createdAt` | Date | Automatically created |
| `updatedAt` | Date | Automatically updated |

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task counts |

### Query parameters

Examples:

```text
GET /api/tasks?status=Pending
GET /api/tasks?priority=High
GET /api/tasks?search=assignment
GET /api/tasks?sort=latest
GET /api/tasks?sort=oldest
GET /api/tasks?sort=dueDate
GET /api/tasks?page=1&limit=10
GET /api/tasks?status=Pending&priority=High&sort=latest
```

Allowed `status`: `Pending`, `In Progress`, `Completed`.

Allowed `priority`: `Low`, `Medium`, `High`.

Allowed `sort`: `latest`, `oldest`, `dueDate`.

### Sample create request

`POST /api/tasks`

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```

### Sample update request

`PATCH /api/tasks/:id`

```json
{
  "status": "In Progress",
  "priority": "Medium"
}
```

### Example successful response

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "generated-mongodb-object-id",
    "title": "Complete Node.js Assignment",
    "description": "Build a REST API using Express",
    "status": "Pending",
    "priority": "High"
  }
}
```

## HTTP status codes

- `200`: Successful request
- `201`: Task created
- `400`: Invalid input or ID
- `404`: Task or route not found
- `500`: Internal server error

## Test with Postman

1. Open Postman.
2. Select **Import**.
3. Import `postman/Task-Management-System.postman_collection.json`.
4. Keep `baseUrl` as `http://localhost:5000`.
5. Run **Create task** first. Its test script saves the returned ID as `taskId`.
6. Try Get all, Get by ID, Update and Delete.
7. Also test filters, search, statistics and the invalid-input examples.
8. Save screenshots of successful CRUD requests and error responses for your submission.

## Git and GitHub

Create a public GitHub repository, then run:

```bash
git init
git add .
git commit -m "Initial project structure"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Continue making small, meaningful commits as you complete features. The assessment asks for at least 12 meaningful commits. Do not make 12 empty commits; commit actual stages of work, for example:

1. Create project structure and package setup
2. Configure Express server
3. Add MongoDB connection
4. Create Mongoose task schema
5. Add create-task endpoint
6. Add get-all-tasks endpoint
7. Add get-task-by-ID endpoint
8. Add update-task endpoint
9. Add delete-task endpoint
10. Add search, filter and sort
11. Add statistics and pagination
12. Add validation and error middleware
13. Build frontend task form and list
14. Add frontend search and filters
15. Add Postman collection and documentation

## Deployment notes

For a hosted version:
1. Create a MongoDB Atlas cluster and database user.
2. Configure Atlas Network Access appropriately for your deployment.
3. Push the project to GitHub.
4. Create a Web Service on Render (or a similar Node.js host) connected to the repository.
5. Set the build command to `npm install` and start command to `npm start`.
6. Add environment variables in the host dashboard:
   - `MONGODB_URI` = your Atlas connection string
   - `NODE_ENV` = `production`
   - `PORT` is normally supplied by the host; the app reads it automatically.
7. Deploy and test the live root URL, frontend and API endpoints.

Never put database credentials in source code, README examples, screenshots or GitHub commits. If a secret is accidentally committed, rotate it.

## AI usage note

AI assistance was used to help draft the initial project structure, example implementation, frontend code and README documentation. The student should review, run, test and understand every file, make their own improvements, and be prepared to explain the code during the project viva.

## Important student checklist

- [ ] Install dependencies and run the project locally.
- [ ] Confirm MongoDB connection.
- [ ] Test every API endpoint in Postman.
- [ ] Test invalid title, invalid status, invalid priority and invalid task ID.
- [ ] Capture Postman screenshots.
- [ ] Create a public GitHub repository; ensure `.env` and `node_modules` are excluded.
- [ ] Make at least 12 meaningful commits.
- [ ] Deploy the API and connect it to MongoDB Atlas.
- [ ] Update this README with your real GitHub and live API URLs.
- [ ] Practice explaining routes, controllers, model, middleware and database connection.
