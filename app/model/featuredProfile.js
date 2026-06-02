const mongoose = require("mongoose");

const featuredProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    expiresAt: {
      type: Date,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const FeaturedProfileModel = mongoose.model(
  "FeaturedProfile",
  featuredProfileSchema,
);
module.exports = FeaturedProfileModel;
