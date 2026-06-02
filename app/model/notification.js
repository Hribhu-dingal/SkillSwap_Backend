const mongoose = require("mongoose");

const notificationSchema =
  new mongoose.Schema(
    {
      receiver: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      sender: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      type: {
        type: String,
        enum: [
          "booking",
          "message",
          "review",
          "wallet",
          "session",
          "system",
        ],
        required: true,
      },

      title: {
        type: String,
        required: true,
      },

      message: {
        type: String,
        required: true,
      },

      link: {
        type: String,
        default: "",
      },

      isRead: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,
    }
  );

const NotificationModel = mongoose.model(
  "Notification",
  notificationSchema
);
module.exports = NotificationModel