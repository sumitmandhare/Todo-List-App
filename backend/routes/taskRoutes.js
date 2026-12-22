
const express = require('express');
const router = express.Router();


const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    searchTasks,
    updateTaskStatus
} = require('../controllers/taskController');

// CREATE TASK
router.post('/', createTask);

// GET ALL TASKS
router.get('/', getAllTasks);

// Search route must come before /:id
router.get('/search', searchTasks);

// GET TASK BY ID
router.get('/:id', getTaskById);

// UPDATE TASK
router.put('/:id', updateTask);

router.patch('/:id/status', updateTaskStatus);

// DELETE TASK
router.delete('/:id', deleteTask);

module.exports = router;
 