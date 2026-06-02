const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    balance: {
      type: Number,
      default: 50,
      min: 0,
    },

    totalEarned: {
      type: Number,
      default: 0,
    },

    totalSpent: {
      type: Number,
      default: 0,
    },

    lifetimeRewards: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const WalletModel = mongoose.model("wallet", walletSchema);
module.exports = WalletModel