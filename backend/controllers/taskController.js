
const taskService = require('../services/taskService');
const mongoose = require('mongoose');

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required.'
            });
        }

        const task = await taskService.createTask({
            title: title.trim(),
            description
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully!',
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL TASKS
const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();

        res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET TASK BY ID
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const task = await taskService.getTaskById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        if (title !== undefined &&
            (typeof title !== 'string' || !title.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Title must be a non-empty string.'
            });
        }

        if (description !== undefined &&
            typeof description !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Description must be a string.'
            });
        }

        if (completed !== undefined && typeof completed !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'Completed must be true or false.'
            });
        }

        const updateData = {};

        if (title !== undefined) updateData.title = title.trim();
        if (description !== undefined) updateData.description = description;
        if (completed !== undefined) updateData.completed = completed;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Provide at least one field to update.'
            });
        }

        const task = await taskService.updateTask(id, updateData);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully!',
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const task = await taskService.deleteTask(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully!'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const searchTasks = async (req, res) => {
    try {
        const { keyword } = req.query;

        if (typeof keyword !== 'string' || !keyword.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a search keyword.'
            });
        }

        const tasks = await taskService.searchTasks(keyword.trim());

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE TASK STATUS
const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { completed } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        if (typeof completed !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'Completed must be true or false.'
            });
        }

        const task = await taskService.updateTaskStatus(id, completed);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Task status updated successfully!',
            task
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    searchTasks,
    updateTaskStatus
};
