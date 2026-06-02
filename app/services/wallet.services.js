const Wallet = require("../model/wallet");

const Transaction = require("../model/transaction");

const creditTokens = async ({
  userId,
  amount,
  source,
  description,
  bookingId = null,
}) => {
  const wallet = await Wallet.findOne({
    user: userId,
  });

  if (!wallet) {
    throw new Error("Wallet not found");
  }

  wallet.balance += amount;

  wallet.totalEarned += amount;

  await wallet.save();

  await Transaction.create({
    user: userId,
    booking: bookingId,
    type: "credit",
    amount,
    source,
    description,
    balanceAfter: wallet.balance,
  });

  return wallet;
};

const debitTokens = async ({
  userId,
  amount,
  source,
  description,
  bookingId = null,
}) => {
  const wallet = await Wallet.findOne({
    user: userId,
  });

  if (!wallet) {
    throw new Error("Wallet not found");
  }

  if (wallet.balance < amount) {
    throw new Error("Insufficient balance");
  }

  wallet.balance -= amount;

  wallet.totalSpent += amount;

  await wallet.save();

  await Transaction.create({
    user: userId,
    booking: bookingId,
    type: "debit",
    amount,
    source,
    description,
    balanceAfter: wallet.balance,
  });

  return wallet;
};

module.exports = {
  creditTokens,
  debitTokens,
};
