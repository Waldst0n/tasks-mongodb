import { Router } from "express";
import taskController from "../controllers/task.controller.js";
import userController from "../controllers/user.controller.js";
import authService from "../services/auth.service.js";
import authController from "../controllers/auth.controller.js";

const route = Router();

//Tasks
route.get("/tasks/", taskController.getAll);
route.post("/tasks/", taskController.create);
route.get("/tasks/completed", taskController.getByCompleted);
route.get("/tasks/:id", taskController.getById);
route.put("/tasks/:id", taskController.update);
route.delete("/tasks/:id", taskController.delete);

//Users
route.get("/users/:id", userController.getById);
route.put("/users/:id", userController.update);
route.delete("/users/:id", userController.deleteById);
route.get("/users", userController.getAll);
route.post("/users", userController.create);

//Auth
route.post("/auth", authController.login);

export default route;
