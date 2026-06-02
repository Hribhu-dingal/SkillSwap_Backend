const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      maxlength: 500,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    image: {
      type: String,
      default: "",
    },

    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },

    tags: [
      {
        type: String,
        lowercase: true,
        trim: true,
      },
    ],

    popularityScore: {
      type: Number,
      default: 0,
    },

    totalLearners: {
      type: Number,
      default: 0,
    },

    totalTeachers: {
      type: Number,
      default: 0,
    },

    isApproved: {
      type: Boolean,
      default: false,
    },

    isTrending: {
      type: Boolean,
      default: false,
    },

  },
  {
    timestamps: true,
  }
);

const SkillModel = mongoose.model("skill", skillSchema);
module.exports = SkillModel