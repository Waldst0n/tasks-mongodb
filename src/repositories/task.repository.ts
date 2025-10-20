import TaskModel from "../models/task.model.js";
import type { Task } from "../types/task.js";

class TaskRepository {
  async getAll() {
    return await TaskModel.find().populate("owner", ["fullName", "email"]);
  }
  async create(task: Task) {
    return await TaskModel.create(task);
  }

  async getById(id: string) {
    return await TaskModel.findById(id).populate("owner", [
      "fullName",
      "email",
    ]);
  }

  async getByCompleted() {
    return await TaskModel.find({ completed: true });
  }

  async update(id: string, taskData: Partial<Task>) {
    return await TaskModel.findByIdAndUpdate(id, taskData, { new: true });
  }

  async delete(id: string) {
    return await TaskModel.findByIdAndDelete(id);
  }
}

export default new TaskRepository();
