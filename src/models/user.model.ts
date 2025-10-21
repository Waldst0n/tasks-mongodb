import { Schema, model, Document } from "mongoose";
import bcrypt from "bcrypt";

export interface IUser extends Document {
  fullName: string;
  userName: string;
  email: string;
  position: string;
  password: string;
}

const UserSchema = new Schema(
  {
    fullName: { type: String, required: true },
    userName: { type: String, required: true, unique: true },
    email: { type: String, unique: true, required: true },
    position: { type: String, required: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  try {
    const passwordIsModified = this.isModified("password");
    if (passwordIsModified) {
      this.password = await bcrypt.hash(this.password, 8);
    }

    next();
  } catch (error) {
    throw error;
  }
});

const UserModel = model<IUser>("User", UserSchema);

export default UserModel;
