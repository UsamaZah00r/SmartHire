import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["application", "job_published", "status_change"],
      required: true,
    },
    title: String,
    message: String,
    relatedId: mongoose.Schema.Types.ObjectId, 
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);


const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
