
import { useState, useEffect } from "react";
import API from "./services/api";
import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // GET: Fetch all tasks
    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await API.get("/");
            setTasks(response.data.tasks || []);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to fetch tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // POST: Add a new task
    const addTask = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Task title is required");
            return;
        }

        try {
            const response = await API.post("/", {
                title: title.trim(),
                description: description.trim(),
                completed: false
            });

            setTasks((prevTasks) => [...prevTasks, response.data.task]);
            setTitle("");
            setDescription("");
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to create task");
        }
    };

    // PUT: Update task
    const updateTask = async (id) => {
        const task = tasks.find((item) => item._id === id);

        if (!task) return;

        const updatedTitle = prompt("Enter updated task title:", task.title);

        if (updatedTitle === null || !updatedTitle.trim()) return;

        const updatedDescription = prompt(
            "Enter updated description:",
            task.description || ""
        );

        if (updatedDescription === null) return;

        try {
            const response = await API.put(`/${id}`, {
                title: updatedTitle.trim(),
                description: updatedDescription.trim(),
                completed: task.completed
            });

            setTasks((prevTasks) =>
                prevTasks.map((item) =>
                    item._id === id ? response.data.task : item
                )
            );

            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update task");
        }
    };

    // DELETE: Delete task
    const deleteTask = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/${id}`);

            setTasks((prevTasks) =>
                prevTasks.filter((task) => task._id !== id)
            );

            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete task");
        }
    };

    // PATCH: Toggle task status
    const toggleTaskStatus = async (id) => {
        const task = tasks.find((item) => item._id === id);

        if (!task) return;

        try {
            const response = await API.patch(`/${id}/status`, {
                completed: !task.completed
            });

            setTasks((prevTasks) =>
                prevTasks.map((item) =>
                    item._id === id ? response.data.task : item
                )
            );

            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update task status"
            );
        }
    };

    // Search tasks
    const searchTasks = async (e) => {
        e.preventDefault();

        if (!search.trim()) {
            fetchTasks();
            return;
        }

        try {
            setLoading(true);

            const response = await API.get("/search", {
                params: {
                    keyword: search.trim()
                }
            });

            setTasks(response.data.tasks || []);
            setError("");
        } catch (err) {
            setError(err.response?.data?.message || "Unable to search tasks");
        } finally {
            setLoading(false);
        }
    };

    // Reset search
    const resetSearch = () => {
        setSearch("");
        fetchTasks();
    };

    return (
        <div className="app-container">

            <h1>My To-Do List</h1>

            {/* Add Task Form */}
            <form onSubmit={addTask} className="task-form">

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">Add Task</button>

            </form>

            {/* Search Form */}
            <form onSubmit={searchTasks} className="search-form">

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <button type="submit">Search</button>

                <button type="button" onClick={resetSearch}>
                    Show All
                </button>

            </form>

            {/* Error Message */}
            {error && <p className="error-message">{error}</p>}

            {/* Task List */}
            {loading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                <ul className="task-list">

                    {tasks.map((task) => (

                        <li key={task._id} className="task-item">

                            <h3>{task.title}</h3>

                            <p>{task.description}</p>

                            <p>
                                Status:{" "}
                                {task.completed ? "Completed" : "Pending"}
                            </p>

                            <button
                                onClick={() => toggleTaskStatus(task._id)}
                            >
                                {task.completed
                                    ? "Mark Pending"
                                    : "Mark Completed"}
                            </button>

                            <button onClick={() => updateTask(task._id)}>
                                Edit
                            </button>

                            <button onClick={() => deleteTask(task._id)}>
                                Delete
                            </button>

                        </li>

                    ))}

                </ul>
            )}

        </div>
    );
}

export default App;
