const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    learner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skill",
      required: true,
    },

    sessionType: {
      type: String,
      enum: ["1to1", "group"],
      default: "1to1",
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    duration: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled", "rescheduled","ongoing"],
      default: "pending",
    },

    meetingLink: {
      type: String,
      default: "",
    },

    googleEventId: {
      type: String,
      default: "",
    },

    notes: {
      type: String,
      default: "",
    },

    learnerJoined: {
      type: Boolean,
      default: false,
    },

    teacherJoined: {
      type: Boolean,
      default: false,
    },

    cancellationReason: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const BookingModel = mongoose.model("booking", bookingSchema);
module.exports = BookingModel