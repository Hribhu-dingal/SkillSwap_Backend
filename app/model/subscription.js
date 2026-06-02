const mongoose = require("mongoose");

const subscriptionSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      plan: {
        type: String,
        enum: [
          "basic",
          "premium",
        ],
        default: "basic",
      },

      amount: {
        type: Number,
        default: 0,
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
    }
  );

const SubscriptionModel = mongoose.model(
  "Subscription",
  subscriptionSchema
);
module.exports = SubscriptionModel