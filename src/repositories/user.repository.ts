import UserModel from "../models/user.model.js";
import type { User } from "../types/user.js";

class UserRepository {
  async getAll() {
    return await UserModel.find();
  }

  async getById(id: string) {
    return await UserModel.findById(id);
  }

  async findByEmail(email: string) {
    return await UserModel.findOne().where("email", email);
  }

  async create(user: User) {
    return await UserModel.create(user);
  }

  async update(id: string, user: User) {
    return UserModel.findByIdAndUpdate(id, user, { new: true });
  }

  async deleteById(id: string) {
    return await UserModel.findByIdAndDelete(id);
  }
}
export default new UserRepository();
