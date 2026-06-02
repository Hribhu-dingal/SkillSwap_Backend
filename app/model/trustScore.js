const mongoose = require("mongoose");

const trustScoreSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        unique: true,
      },

      score: {
        type: Number,
        default: 100,
      },

      suspiciousActivities: {
        type: Number,
        default: 0,
      },

      fakeReviewAttempts: {
        type: Number,
        default: 0,
      },

      reportsReceived: {
        type: Number,
        default: 0,
      },

      blockedSessions: {
        type: Number,
        default: 0,
      },
    },
    {
      timestamps: true,
    }
  );

const trustScoreModel = mongoose.model(
  "TrustScore",
  trustScoreSchema
);

module.exports = trustScoreModel