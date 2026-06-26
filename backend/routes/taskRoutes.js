const express = require("express");

const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const {
  protect,
} = require("../middleware/authMiddleware");



// Create Task - Admin Only
router.post(
  "/",
  protect,

  createTask
);

// View Tasks
router.get(
  "/",
  protect,
  getTasks
);

// Edit Task - Admin Only
router.put(
  "/edit/:id",
  protect,

  updateTask
);

// Change Status
router.put(
  "/:id",
  protect,
  updateTaskStatus
);

// Delete Task - Admin Only
router.delete(
  "/:id",
  protect,
  
  deleteTask
);

module.exports = router;