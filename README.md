# Full-Stack To-Do List Application

A full-stack To-Do List application built using React.js, Node.js, Express.js, and MongoDB. It allows users to create, manage, update, search, and delete tasks through an interactive user interface.

## 🚀 Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Mark tasks as completed
- Mark tasks as pending
- Delete tasks
- Search tasks by keyword
- MongoDB database integration
- RESTful API architecture
- Responsive user interface

## 🛠️ Technologies Used

| Frontend | Backend | Database |
|---|---|---|
| React.js | Node.js | MongoDB |
| Vite | Express.js | Mongoose |
| JavaScript | REST API | |
| HTML5 | JavaScript | |
| CSS3 | | |

## 📂 Project Structure

```text
Todo-List-App/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

# 💻 Frontend Setup

### Technologies
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Installation

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

# ⚙️ Backend Setup

### Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Installation

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8081
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:8081`

# 🔗 API Endpoints

Base URL: `http://localhost:8081/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all tasks |
| POST | `/` | Create a new task |
| GET | `/:id` | Get task by ID |
| PUT | `/:id` | Update task |
| PATCH | `/:id/status` | Update task status |
| DELETE | `/:id` | Delete task |
| GET | `/search?keyword=value` | Search tasks |

# 📝 Example Request Body

```json
{
  "title": "Learn Node.js",
  "description": "Complete To-Do List assignment",
  "completed": false
}
```

# 🔄 Application Workflow

1. User interacts with the React frontend.
2. Frontend sends an HTTP request to the Express.js backend.
3. Backend routes the request to the appropriate controller.
4. Controller and service process the task operation.
5. Mongoose communicates with MongoDB.
6. Backend returns a JSON response.
7. Frontend displays the updated task information.

# 🗄️ Database

MongoDB stores all task information. Mongoose manages database connections, schemas, validations, and CRUD operations.

Each task receives a unique MongoDB `_id`.

# 🔐 Security Note

- Keep database credentials inside the `.env` file.
- Never upload `.env` or sensitive credentials to GitHub.
- Use `.gitignore` to exclude environment files and `node_modules`.

# 👨‍💻 Author

**Sumit Mandhare**

GitHub: [sumitmandhare](https://github.com/sumitmandhare)

## 📌 Project Repository

[View Full-Stack To-Do List on GitHub](https://github.com/sumitmandhare/Todo-List-App)
