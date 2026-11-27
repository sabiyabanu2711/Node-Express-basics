# Tasks REST API (Week 4: Node & Express Basics)

A simple, clean, and structured **CRUD REST API** built with **Node.js** and **Express**, featuring separated routes, controllers, data layer, environment variables, automated tests, and a ready-to-import Postman collection.

## Project Structure

```text
├── .env.example                            # Sample environment variables
├── .gitignore                              # Ignores node_modules and .env
├── package.json                            # Dependencies and npm scripts
├── postman/
│   └── Tasks_API.postman_collection.json   # Ready-to-import Postman collection
├── src/
│   ├── app.js                              # Express app setup & error handling
│   ├── server.js                           # Server entry point (loads .env)
│   ├── controllers/
│   │   └── taskController.js               # Request validation & response logic
│   ├── data/
│   │   └── taskStore.js                    # In-memory data layer
│   └── routes/
│       └── taskRoutes.js                   # 5 CRUD route definitions
└── tests/
    └── tasks.test.js                       # Normal & failure-case API tests
```

## The 5 CRUD Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Action |
| --- | --- | --- |
| `GET` | `/api/tasks` | Get all tasks |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task by ID |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

## How to Run

1. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` (already created for you):
   ```env
   PORT=3000
   NODE_ENV=development
   ```
3. Start the server:
   ```bash
   npm start
   ```
   Or run in watch mode while developing:
   ```bash
   npm run dev
   ```

## How to Run Automated Tests

```bash
npm test
```

## How to Test in Postman & Submit

1. Start the server with `npm start`.
2. Open **Postman** → click **Import** → select `postman/Tasks_API.postman_collection.json`.
3. Send the 5 requests (`1. Get All Tasks` → `2. Create Task` → `3. Get Task By ID` → `4. Update Task` → `5. Delete Task`) or use **Run collection**.
4. Export/attach `postman/Tasks_API.postman_collection.json` as your assignment submission.

