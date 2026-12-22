# 📝 To-Do List Application – Frontend

A responsive To-Do List application developed using React.js, JavaScript, HTML5, CSS3, and Axios. It allows users to manage daily tasks through a simple and interactive user interface.

## 🚀 Project Overview

The frontend communicates with a Node.js and Express.js backend through REST APIs and displays task information stored in MongoDB.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios
- Vite

## ✨ Features

- Add new tasks with title and description.
- Display all tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Mark tasks as pending.
- Search tasks by keyword.
- Show all tasks.
- Responsive user interface.
- Real-time frontend updates after API operations.

## 📂 Project Structure

```text
frontend/
│
├── public/
├── src/
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Frontend

```bash
cd Todo-List-App/frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Axios

```bash
npm install axios
```

### 5. Start the Development Server

```bash
npm run dev
```

Open your browser:

http://localhost:5173

## 🔗 Backend API Connection

The frontend uses Axios to communicate with the backend.

API Base URL:

```text
http://localhost:8081/api/tasks
```

The frontend uses the following API operations:

| Method | Operation |
|---|---|
| GET | Fetch tasks |
| POST | Create task |
| PUT | Update task |
| PATCH | Update task status |
| DELETE | Delete task |
| GET | Search tasks |

**Note:** The backend server must be running for the frontend API features to work.

## 📸 Application Features

1. Add Task
2. View All Tasks
3. Edit Task
4. Delete Task
5. Mark as Completed
6. Mark as Pending
7. Search Tasks
8. Show All Tasks

## 🎯 Learning Outcomes

- Understanding React components.
- Managing state using `useState`.
- Fetching data using `useEffect`.
- Integrating REST APIs using Axios.
- Handling form submissions.
- Performing CRUD operations.
- Applying CSS styling and responsive design.


⭐ Developed as a full-stack learning project using React.js.
