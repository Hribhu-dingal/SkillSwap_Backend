const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
    },

    type: {
      type: String,
      enum: ["credit", "debit", "reward"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    source: {
      type: String,
      enum: [
        "teaching",
        "learning",
        "streak",
        "achievement",
        "admin",
        "refund",
      ],
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    balanceAfter: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

const TransactionModel = mongoose.model("transaction", transactionSchema);
module.exports = TransactionModel