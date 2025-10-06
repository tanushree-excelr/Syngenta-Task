import Todo from "../model/todoModel.js";
import User from "../model/userModel.js";

// Create todo
export const createTodo = async (req, res) => {
  try {
    const { user, title, description } = req.body;
    if (!title) return res.status(400).json({ error: "Title required" });

    
    if (user) {
      const u = await User.findById(user);
      if (!u) return res.status(400).json({ error: "User not found" });
    }

    const todo = await Todo.create({ user, title, description });
    res.status(201).json(todo);
  } catch (err) {
    console.error("createTodo error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    console.error("getTodos error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id).populate("user", "name email");
    if (!todo) return res.status(404).json({ error: "Todo not found" });
    res.json(todo);
  } catch (err) {
    console.error("getTodo error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getTodosByUser = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.params.userId }).populate("user", "name email");
    res.json(todos);
  } catch (err) {
    console.error("getTodosByUser error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const updateTodo = async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate("user", "name email");
    if (!updated) return res.status(404).json({ error: "Todo not found" });
    res.json(updated);
  } catch (err) {
    console.error("updateTodo error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const deleteTodo = async (req, res) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Todo not found" });
    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    console.error("deleteTodo error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
