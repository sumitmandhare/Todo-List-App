
const Task = require('../models/Task');

// Create a new task
const createTask = async (taskData) => {
    return await Task.create(taskData);
};

// Get all tasks
const getAllTasks = async () => {
    return await Task.find().sort({ createdAt: -1 });
};

// Get task by ID
const getTaskById = async (id) => {
    return await Task.findById(id);
};

// Update task
const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(
        id,
        taskData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete task
const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

// Search tasks
const searchTasks = async (keyword) => {
    return await Task.find({
        $or: [
            { title: { $regex: keyword, $options: 'i' } },
            { description: { $regex: keyword, $options: 'i' } }
        ]
    });
};

const updateTaskStatus = async (id, completed) => {
    return await Task.findByIdAndUpdate(
        id,
        { completed },
        {
            new: true,
            runValidators: true
        }
    );
};

// Export all functions
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    searchTasks,
    updateTaskStatus
};
