const TodoList = require("../models/todoList");

const createTodoList = async (req, res) => {
    try {
        const { title } = req.body;
        const todoList = await TodoList.create({ title, user: req.user._id });
        res.status(201).json(todoList);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getTodoLists = async (req, res) => {
    try {
        const lists = await TodoList.find({ user: req.user._id });
        res.json(lists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};  

const updateTodoList = async (req, res) => {
    try {
        const todo = await TodoList.findOne({ _id: req.params.id, user: req.user._id });
        if (!todo) {
            return res.status(404).json({ message: "Todo list not found" });
        }
        todo.title = req.body.title || todo.title;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    }catch(error){
        res.status(500).json({ message: error.message });   
    }
};

const deleteTodoList = async (req, res) => {
    try {
        const todo = await TodoList.findOneAndDelete({ _id: req.params.id, user: req.user._id });       
        if (!todo) {
            return res.status(404).json({ message: "Todo list not found" });
        }
        res.json({ message: "Todo list deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTodoList, getTodoLists, updateTodoList, deleteTodoList };