import express from "express";
import {
  createTodo,
  getTodos,
  getTodo,
  getTodosByUser,
  updateTodo,
  deleteTodo
} from "../controller/todoController.js";

const router = express.Router();

router.post("/", createTodo);               
router.get("/", getTodos);                  
router.get("/:id", getTodo);                
router.get("/user/:userId", getTodosByUser);
router.put("/:id", updateTodo);             
router.delete("/:id", deleteTodo);          

export default router;
