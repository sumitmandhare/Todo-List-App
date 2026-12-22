
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}));

const PORT = process.env.PORT || 8081;

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to To-Do List API!'
    });
});

// Task routes
app.use('/api/tasks', taskRoutes);

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
