const express = require("express");
const router = express.Router();
const { authenticateUser } = require("../../middleware/auth");
const WalletController = require("../../controller/user/WalletController");

router.get("/wallet", authenticateUser, WalletController.getWallet);

router.get("/transactions", authenticateUser, WalletController.getTransactions);

module.exports = router;