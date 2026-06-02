const express = require("express");
const router = express.Router();
const ChatController = require("../../controller/user/ChatController");
const { authenticateUser } = require("../../middleware/auth");

router.post("/message", authenticateUser, ChatController.saveMessage);

router.get("/messages/:receiverId", authenticateUser, ChatController.getMessages);

module.exports = router;
