const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "booking",
      required: true,
      unique: true,
    },

    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reviewee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skill",
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    feedback: {
      type: String,
      maxlength: 1000,
      default: "",
    },

    tags: [
      {
        type: String,
      },
    ],

    isFlagged: {
      type: Boolean,
      default: false,
    },

    fraudScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const ReviewModel = mongoose.model("review", reviewSchema);

module.exports = ReviewModel;
