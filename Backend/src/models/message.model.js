import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: [true, "Message must belong to a chat"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Message must be from a user"],
    },
    content: {
      type: String,
      required: [true, "Please provide message content"],
      trim: true,
    },
    role: {
      type: String,
      enum: ["user", "assistant"],
      default: "user",
    },
  },
  {
    timestamps: true,
  }
);

const messageModel=mongoose.model("Message", messageSchema);

export default  messageModel;
