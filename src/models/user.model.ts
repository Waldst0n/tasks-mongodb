import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  userName: string;
  email: string;
  position: string;
}

const UserSchema = new Schema(
  {
    fullName: { type: String, required: true },
    userName: { type: String, required: true, unique: true },
    email: { type: String, unique: true, required: true },
    position: { type: String, required: true },
  },
  { timestamps: true }
);

const UserModel = model<IUser>("User", UserSchema);

export default UserModel;
