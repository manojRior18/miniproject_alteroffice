const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
    getTodoStats
} = require("../controllers/todoController");
module.exports = router;
router.get("/stats/:listId", protect, getTodoStats);
router.post("/", protect, createTodo);
router.get("/", protect, getTodos);
router.put("/:id", protect, updateTodo);
router.delete("/:id", protect, deleteTodo);