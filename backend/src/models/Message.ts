import mongoose, { Schema, type Document } from "mongoose";
export interface IMessage extends Document {
  chat: mongoose.Types.ObjectId;
  sender: mongoose.Types.ObjectId;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    chat: { type: Schema.Types.ObjectId, ref: "Message", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);
// indexes for faster queries

MessageSchema.index({ chat: 1, createdAt: 1 }); //oldest one first
// 1 is in the ascending order and -1 descenbding

export const Message = mongoose.model("Message", MessageSchema);
