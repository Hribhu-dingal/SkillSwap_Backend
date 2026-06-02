const mongoose = require("mongoose");
const Joi = require("joi");

const availabilitySchema = new mongoose.Schema(
  {
    day: {
      type: String,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      required: true,
    },

    startTime: {
      type: String,
      required: true,
    },

    endTime: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const portfolioSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    default: "",
  },

  fileUrl: {
    type: String,
    required: true,
  },

  fileType: {
    type: String,
    enum: ["image", "pdf", "certificate", "project"],
  },
});

const userSkillSchema = new mongoose.Schema({
    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skill",
      required: true,
    },

  proficiency: {
    type: String,
    enum: ["Beginner", "Intermediate", "Expert"],
    default: "Beginner",
  },
},
{ _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: function () {
        return !this.googleId;
      },
    },

    image: {
      type: String,
      default: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    },

    bio: {
      type: String,
      default: "",
      maxlength: 500,
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },

    googleId: {
      type: String,
      default: null,
    },

    role: {
      type: String,
      enum: ["user", "admin", "superadmin"],
      default: "user",
    },

    skillsOffered: [userSkillSchema],

    skillsWanted: [userSkillSchema],

    portfolio: [portfolioSchema],

    skillTokens: {
      type: Number,
      default: 50,
      min: 0,
    },

    reputation: {
      type: Number,
      default: 0,
      min: 0,
    },

    badges: [String],

    availability: [availabilitySchema],

    refreshTokens: [String],

    twoFactorEnabled: {
      type: Boolean,
      default: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },

    lastActive: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

const registerValidation = Joi.object({
  name: Joi.string().min(2).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).max(30).required(),

  image: Joi.any().optional(),
});

const loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateProfileValidation = Joi.object({
  name: Joi.string().min(2).max(50),

  image: Joi.string().optional(),

  bio: Joi.string().max(500),

  skillsOffered: Joi.array().items(Joi.string().hex().length(24)),

  skillsWanted: Joi.array().items(Joi.string().hex().length(24)),

  availability: Joi.array().items(
    Joi.object({
      day: Joi.string().valid(
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ),

      startTime: Joi.string(),

      endTime: Joi.string(),
    }),
  ),

  twoFactorEnabled: Joi.boolean(),
});

module.exports = {
  User,
  registerValidation,
  loginValidation,
  updateProfileValidation,
};
