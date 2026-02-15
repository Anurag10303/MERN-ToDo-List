import express from "express";
import {
  AllList,
  createList,
  updateList,
  deleteList,
} from "../controllers/list.controller.js";
const taskRouter = express.Router();
taskRouter.post("/", createList);
taskRouter.get("/", AllList);
taskRouter.put("/:id", updateList);
taskRouter.delete("/:id", deleteList);
export default taskRouter;
