const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
    createTodoList,
    getTodoLists,
    updateTodoList,
    deleteTodoList
} = require("../controllers/todoListController");

router.post("/", protect, createTodoList);
router.get("/", protect, getTodoLists);
router.put("/:id", protect, updateTodoList);
router.delete("/:id", protect, deleteTodoList);
module.exports = router;