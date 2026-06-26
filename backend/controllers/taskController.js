const Task = require("../models/Task");
const Activity = require("../models/Activity");
const Notification = require("../models/Notification");

// Create Task
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      team,
      assignedTo,
      dueDate,
      priority,
    } = req.body;

    const task = await Task.create({
      title,
      description,
      team,
      assignedTo,
      dueDate,
      priority,
      createdBy: req.user.id,
    });

    await Activity.create({
      user: req.user.name || "User",
      action: `created task ${title}`,
    });

    if (assignedTo) {
      await Notification.create({
        user: assignedTo,
        message: `You were assigned task "${title}"`,
      });
    }

    res.status(201).json({
      message: "Task Created Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .populate("team", "name");

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Edit Task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.title =
      req.body.title || task.title;

    task.description =
      req.body.description ||
      task.description;

    task.priority =
      req.body.priority ||
      task.priority;

    task.assignedTo =
      req.body.assignedTo ||
      task.assignedTo;

    task.dueDate =
      req.body.dueDate ||
      task.dueDate;

    await task.save();

    await Activity.create({
      user: req.user.name || "User",
      action: `updated task ${task.title}`,
    });

    res.status(200).json({
      message: "Task Updated",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Task Status
const updateTaskStatus = async (
  req,
  res
) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.status = req.body.status;

    await task.save();

    await Activity.create({
      user: req.user.name || "User",
      action: `changed ${task.title} to ${task.status}`,
    });

    res.status(200).json({
      message:
        "Task Updated Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Task
const deleteTask = async (
  req,
  res
) => {
  try {
    const task = await Task.findById(
      req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await Activity.create({
      user: req.user.name || "User",
      action: `deleted task ${task.title}`,
    });

    await Task.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:
        "Task Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  updateTaskStatus,
  deleteTask,
};