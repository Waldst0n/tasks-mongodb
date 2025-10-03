import { Router } from "express";
import taskController from "../controllers/task.controller.js";

const taskRouter = Router();

taskRouter.get("/", taskController.getAll);
taskRouter.post("/", taskController.create);
taskRouter.get("/completed", taskController.getByCompleted);
taskRouter.get("/:id", taskController.getById);
taskRouter.put("/:id", taskController.update);
taskRouter.delete("/:id", taskController.delete);

export default taskRouter;
