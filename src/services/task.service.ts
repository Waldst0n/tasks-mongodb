import taskRepository from "../repositories/task.repository.js";
import type { Task } from "../types/task.js";

class TaskService {
  async getAll() {
    return await taskRepository.getAll();
  }

  async create(task: Task) {
    return await taskRepository.create(task);
  }

  async getById(id: string) {
    return await taskRepository.getById(id);
  }

  async getByCompleted() {
    return await taskRepository.getByCompleted();
  }

  async update(id: string, task: Partial<Task>) {
    return await taskRepository.update(id, task);
  }

  async delete(id: string) {
    return await taskRepository.delete(id);
  }
}

export default new TaskService();
