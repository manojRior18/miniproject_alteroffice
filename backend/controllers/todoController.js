const Todo = require("../models/Todo");

const createTodo = async (req, res) => {
    try {
        const { title, description, todoListId } = req.body;
        const todo = await Todo.create({ title, description, todoList: todoListId, user: req.user._id });
        res.status(201).json(todo);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user._id });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
    const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }   
        todo.title = req.body.title || todo.title;
        todo.description = req.body.description || todo.description;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

const deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }
        res.json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const getTodoStats  = async (req, res) => {
    try {
        const totalTodos = await Todo.countDocuments({ user: req.user._id });
        const completedTodos = await Todo.countDocuments({ user: req.user._id, completed: true });
        const pendingTodos = await Todo.countDocuments({ user: req.user._id, completed: false });   
        res.json({ totalTodos, completedTodos, pendingTodos });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTodo, getTodos, updateTodo, deleteTodo, getTodoStats };

