const express = require("express");
const router = express.Router();
const { authenticateUser } = require("../../middleware/auth");
const NotificationController = require("../../controller/user/NotificationController");

router.get(
  "/notifications",
  authenticateUser,
  NotificationController.getNotifications,
);

router.patch(
  "/notification/read/:id",
  authenticateUser,
  NotificationController.markAsRead,
);

router.delete(
  "/notification/delete/:id",
  authenticateUser,
  NotificationController.deleteNotification,
);

module.exports = router;
