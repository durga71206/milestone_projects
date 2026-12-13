
const Task = require("../models/taskModel");

// Create Task
exports.createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json({
            message: "Task created successfully",
            data: task
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get All Tasks
exports.getTasks = async (req, res) => {
    try {
        const { status, priority, search, sort } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        const sortOptions = {
            latest: { createdAt: -1 },
            oldest: { createdAt: 1 },
            dueDate: { dueDate: 1 }
        };

        const tasks = await Task.find(filter)
            .sort(sortOptions[sort] || { createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Task Statistics
exports.getStats = async (req, res) => {
    try {
        const total = await Task.countDocuments();
        const pending = await Task.countDocuments({ status: "Pending" });
        const inProgress = await Task.countDocuments({ status: "In Progress" });
        const completed = await Task.countDocuments({ status: "Completed" });

        res.status(200).json({
            total,
            pending,
            inProgress,
            completed
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Single Task
exports.getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update Task
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete Task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
