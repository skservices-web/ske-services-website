import { Schema, model, Document } from "mongoose";

export interface ICounter extends Document {
  date: string;
  sequence: number;
}

const counterSchema = new Schema<ICounter>(
  {
    date: {
      type: String,
      required: true,
      unique: true,
    },

    sequence: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Counter = model<ICounter>("Counter", counterSchema);

export default Counter;