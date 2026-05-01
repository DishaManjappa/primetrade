const express = require("express");
const { body } = require("express-validator");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const validate = require("../middleware/validate");
const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get tasks for user or all tasks for admin
 */
router.get("/", getTasks);

router.post(
  "/",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Invalid status"),
  ],
  validate,
  createTask
);

router.get("/:id", getTaskById);

router.put(
  "/:id",
  [
    body("title").optional().notEmpty().withMessage("Title cannot be empty"),
    body("status")
      .optional()
      .isIn(["todo", "in-progress", "done"])
      .withMessage("Invalid status"),
  ],
  validate,
  updateTask
);

router.delete("/:id", deleteTask);

// Admin-only route example
router.get("/admin/all", authorizeRoles("admin"), async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Admin access confirmed",
  });
});

module.exports = router;