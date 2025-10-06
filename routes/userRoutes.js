import express from "express";
import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} from "../controller/userController.js";

const router = express.Router();

router.post("/", createUser);      // POSt
router.get("/", getUsers);         // GET 
router.get("/:id", getUser);       // GET 
router.put("/:id", updateUser);    // PUT 
router.delete("/:id", deleteUser); // DELETE 

export default router;
