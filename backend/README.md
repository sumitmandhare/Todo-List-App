# To-Do List API – Backend

## 1. Project Overview

The To-Do List API is a backend application developed using Node.js, Express.js, and MongoDB.

It allows users to manage their daily tasks through RESTful APIs. Users can create, view, update, delete, search, and change the completion status of tasks.

The application follows a structured architecture using Routes, Controllers, Services, and Models to maintain clean, reusable, and organized code.


## 3. Project Folder Structure

The project follows a modular architecture to separate different responsibilities.

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── models/
│   └── Task.js
│
├── routes/
│   └── taskRoutes.js
│
├── services/
│   └── taskService.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── index.js
└── README.md
```

### Folder Description

- **config/** – Contains database connection configuration.
- **controllers/** – Handles incoming API requests and sends responses.
- **models/** – Defines the MongoDB task schema using Mongoose.
- **routes/** – Defines API endpoints and HTTP methods.
- **services/** – Contains reusable business logic and database operations.
- **.env** – Stores environment variables such as PORT and MONGO_URI.
- **index.js** – Main entry point of the application.
- **README.md** – Contains project documentation.

## 4. API Endpoints and HTTP Methods

The To-Do List application provides RESTful API endpoints to perform CRUD operations and manage tasks.

**Base URL:**
```text
http://localhost:8081/api/tasks
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id/status` | Update task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/search?keyword=value` | Search tasks by title or description |

### HTTP Methods Explanation

- **POST:** Creates a new task in MongoDB.
- **GET:** Retrieves all tasks or a specific task.
- **PUT:** Updates the task details.
- **PATCH:** Partially updates the task completion status.
- **DELETE:** Removes a task from MongoDB.
- **SEARCH:** Finds tasks using a keyword in the title or description.

## 5. Request Body Formats and Field Validations

The API accepts JSON data from clients. The request body is validated before processing the data.

### 5.1 Create Task – POST

**Endpoint:**
```http
POST /api/tasks
```

**Request Body:**
```json
{
  "title": "Learn Node.js",
  "description": "Complete To-Do List assignment",
  "completed": false
}
```

**Field Validations:**

| Field | Data Type | Validation |
|---|---|---|
| title | String | Required, cannot be empty |
| description | String | Optional, must be a string |
| completed | Boolean | Must be true or false |

### 5.2 Update Task – PUT

**Endpoint:**
```http
PUT /api/tasks/:id
```

**Request Body:**
```json
{
  "title": "Learn Express.js",
  "description": "Complete backend development",
  "completed": false
}
```

**Field Validations:**

- Task ID must be a valid MongoDB ObjectId.
- Title must be a non-empty string.
- Description must be a string if provided.
- Completed must be a boolean if provided.

### 5.3 Update Task Status – PATCH

**Endpoint:**
```http
PATCH /api/tasks/:id/status
```

**Request Body:**
```json
{
  "completed": true
}
```

**Field Validations:**

- Task ID must be a valid MongoDB ObjectId.
- Completed field is required.
- Completed must be a boolean value.

### 5.4 Delete Task – DELETE

**Endpoint:**
```http
DELETE /api/tasks/:id
```

**Request Body:** Not required.

**Validation:**

- Task ID must be a valid MongoDB ObjectId.
- Task must exist before deletion.

## 6. Response Formats and HTTP Status Codes

The API returns JSON responses to indicate whether an operation was successful or failed.

### 6.1 Success Responses

**201 Created – Task Created**

```json
{
  "success": true,
  "message": "Task created successfully!",
  "task": {
    "_id": "6b2aa2796fdac1706206ad1a",
    "title": "Learn Node.js",
    "description": "Complete To-Do List assignment",
    "completed": false
  }
}
```

**200 OK – Data Retrieved / Updated / Deleted**

```json
{
  "success": true,
  "message": "Task retrieved successfully!",
  "task": {
    "_id": "6b2aa2796fdac1706206ad1a",
    "title": "Learn Node.js",
    "completed": false
  }
}
```

### 6.2 Error Responses

**400 Bad Request – Validation Error**

```json
{
  "success": false,
  "message": "Title is required"
}
```

**404 Not Found – Task Not Found**

```json
{
  "success": false,
  "message": "Task not found"
}
```

**500 Internal Server Error**

```json
{
  "success": false,
  "message": "Internal server error"
}
```

### 6.3 HTTP Status Codes

| Status Code | Meaning | Usage |
|---|---|---|
| 200 | OK | Successful GET, PUT, PATCH or DELETE |
| 201 | Created | Task created successfully |
| 400 | Bad Request | Invalid request data |
| 404 | Not Found | Requested task does not exist |
| 500 | Internal Server Error | Unexpected server error |

These status codes help clients understand the result of each API request.


## 7. MongoDB ObjectId Generation Logic

The application uses MongoDB with Mongoose to store and manage task records.

### What is ObjectId?

MongoDB automatically generates a unique identifier called `_id` for every document stored in a collection.

### How ObjectId Works

1. When a user creates a new task, the API receives the task details.
2. The Mongoose model sends the data to MongoDB.
3. MongoDB automatically generates a unique ObjectId.
4. The generated ObjectId is stored in the `_id` field.
5. The API returns the created task along with its unique ID.

### Example

```json
{
  "_id": "6b2aa2796fdac1706206ad1a",
  "title": "Learn Node.js",
  "description": "Complete To-Do List assignment",
  "completed": false
}
```

### ObjectId Validation

Mongoose provides an ObjectId validation method:

```javascript
mongoose.Types.ObjectId.isValid(id);
```

This helps check whether the provided ID has a valid ObjectId format before performing database operations.

### Benefits

- Provides a unique identifier for each task.
- Helps retrieve individual tasks.
- Supports update and delete operations.
- Prevents confusion between different task records.

## 8. API Workflow

The To-Do List API follows a layered architecture using Routes, Controllers, Services, Models, and MongoDB.

### How the API Works

1. **Client Request:** The client sends an HTTP request using Postman or a frontend application.
2. **Express Server:** Express receives the incoming request.
3. **Routes:** The route file identifies the requested endpoint and HTTP method.
4. **Controllers:** The controller handles the request and prepares the response.
5. **Services:** The service layer performs the required business logic and database operations.
6. **Models:** The Mongoose model interacts with the MongoDB collection.
7. **MongoDB:** MongoDB stores, retrieves, updates, or deletes task records.
8. **API Response:** The server returns a JSON response with an appropriate HTTP status code.

### Example: Creating a Task

```text
Client (Postman / React)
          |
          v
    Express Server
          |
          v
     Task Routes
          |
          v
   Task Controller
          |
          v
    Task Service
          |
          v
     Task Model
          |
          v
       MongoDB
          |
          v
    JSON Response
```

### CRUD Workflow

- **Create:** POST request → Save a new task.
- **Read:** GET request → Retrieve task records.
- **Update:** PUT/PATCH request → Modify task information.
- **Delete:** DELETE request → Remove a task.

This architecture improves code organization, maintainability, and reusability.

## 9. Environment Variables and Setup Instructions

### 9.1 Environment Variables

The project uses environment variables to store configuration details securely.

Create a `.env` file in the backend root directory.

**Example:**

```env
PORT=8081
MONGO_URI=mongodb://127.0.0.1:27017/todoDB
```

**Variable Description:**

| Variable | Description |
|---|---|
| PORT | Port number used by the Express server |
| MONGO_URI | MongoDB database connection string |

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 9.2 Installation Steps

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the backend folder**

```bash
cd backend
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Configure environment variables**

Create a `.env` file and add your MongoDB connection string and port number.

**Step 5: Start the server**

```bash
npm run dev
```

### 9.3 Verify the Server

Open your browser or Postman and visit:

```text
http://localhost:8081
```

If the server is running correctly, it should return the configured home route response.

### 9.4 Required Software

- Node.js
- npm
- MongoDB
- Visual Studio Code
- Postman

The project is ready to run after installing the dependencies and configuring the environment variables.


## 10. Challenges Faced and Solutions

During the development of the To-Do List API, several challenges were encountered and resolved.

### 1. MongoDB Database Connection

**Challenge:** Connecting the Express.js application to MongoDB.

**Solution:** Used Mongoose to establish and manage the MongoDB database connection.

### 2. API Routing

**Challenge:** Organizing different API endpoints for CRUD operations.

**Solution:** Used Express Router to separate routes and maintain clean code.

### 3. Request Validation

**Challenge:** Handling invalid or missing user input.

**Solution:** Implemented validation to check required fields and data types before processing requests.

### 4. Unique Task Identification

**Challenge:** Identifying individual tasks during update and delete operations.

**Solution:** Used MongoDB ObjectId to uniquely identify each task.

### 5. Error Handling

**Challenge:** Managing errors such as invalid IDs, missing tasks, and server errors.

**Solution:** Implemented appropriate HTTP status codes and JSON error responses.

### 6. API Testing

**Challenge:** Verifying whether all API endpoints were functioning correctly.

**Solution:** Used Postman to test GET, POST, PUT, PATCH, DELETE, and search operations.

### 7. Server Management

**Challenge:** Restarting the server whenever code changes were made.

**Solution:** Used Nodemon to automatically restart the server during development.

### Learning Outcomes

- Learned REST API development using Express.js.
- Improved understanding of MongoDB and Mongoose.
- Practiced CRUD operations.
- Learned request validation and error handling.
- Understood modular backend architecture.
- Gained practical experience testing APIs using Postman.