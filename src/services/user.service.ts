import UserRepository from "../repositories/user.repository.js";
import bcrypt from "bcrypt";
import type { User } from "../types/user.js";

class UserService {
  async getAll() {
    return await UserRepository.getAll();
  }

  async findById(id: string) {
    return await UserRepository.getById(id);
  }

  async findByEmail(email: string) {
    return await UserRepository.findByEmail(email);
  }

  async create(user: User) {
    return await UserRepository.create(user);
  }

  async update(id: string, user: User) {
    return await UserRepository.update(id, user);
  }

  async deleteById(id: string) {
    return await UserRepository.deleteById(id);
  }
}

export default new UserService();
