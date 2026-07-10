import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: [true, "Message must belong to a chat"],
    },
    content: {
      type: String,
      required: [true, "Please provide message content"],
      trim: true,
    },
    role: {
      type: String,
      enum: ["user", "ai"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

const messageModel=mongoose.model("Message", messageSchema);

export default  messageModel;
