import TaskModel, { type Itask } from "../models/task.model.js";
import type { CreateTask, UpdateTask } from "../types/task.js";

class TaskRepository {
  async getAll() {
    return await TaskModel.find().populate("owner");
  }
  async create(task: CreateTask) {
    return await TaskModel.create(task);
  }

  async getById(id: string) {
    return await TaskModel.findById(id).populate("owner");
  }

  async getByCompleted() {
    return await TaskModel.find({ completed: true });
  }

  async update(id: string, taskData: Partial<UpdateTask>) {
    return await TaskModel.findByIdAndUpdate(id, taskData, { new: true });
  }

  async delete(id: string) {
    return await TaskModel.findByIdAndDelete(id);
  }
}

export default new TaskRepository();
