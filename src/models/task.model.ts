import { Schema, model, Document } from "mongoose";
import UserModel from "./user.model.js";

export interface Itask extends Document {
  description: string;
  completed: boolean;
  owner: string;
}

const taskSchema = new Schema(
  {
    description: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },

    owner: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: UserModel,
    },
  },
  { timestamps: true }
);

const TaskModel = model<Itask>("Task", taskSchema);

export default TaskModel;
