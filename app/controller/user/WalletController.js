const Wallet = require("../../model/wallet");

const Transaction = require("../../model/transaction");

class WalletController {
  // GET WALLET

  async getWallet(req, res) {
    try {
      const wallet = await Wallet.findOne({
        user: req.user.id,
      });

      return res.status(200).json({
        success: true,
        wallet,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET TRANSACTIONS

  async getTransactions(req, res) {
    try {
      const transactions = await Transaction.find({
        user: req.user.id,
      }).sort({
        createdAt: -1,
      });

      return res.status(200).json({
        success: true,
        transactions,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
}

module.exports = new WalletController();
