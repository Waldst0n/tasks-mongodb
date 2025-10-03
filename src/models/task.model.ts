import { Schema, model, Document } from "mongoose";

export interface Itask extends Document {
  description: string;
  completed: boolean;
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
  },
  { timestamps: true }
);

const TaskModel = model<Itask>("Task", taskSchema);

export default TaskModel;
