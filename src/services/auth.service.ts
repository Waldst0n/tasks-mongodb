import type { User } from "../types/user.js";
import UserService from "./user.service.js";
import bcrypt from "bcrypt";

class AuthService {
  async login(email: string, password: string) {
    if (!email) {
      throw new Error("invalid Email or password");
    }
    const user = await UserService.findByEmail(email);
    if (!user) {
      throw new Error("User not found");
    }
    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      throw new Error("invalid Email or password");
    }
    return { user };
  }
}

export default new AuthService();
