const Notification = require("../../model/notification");
const { getIO, onlineUsers } = require("../../socket/socket");

class NotificationController {
  async createNotification(sender, receiver, title, message, type = "general") {
    try {
      const notification = await Notification.create({
        sender,
        receiver,
        title,
        message,
        type,
      });

      await notification.populate("sender", "name image");

      const io = getIO();

      console.log("Emitting notification to room:", receiver.toString());

      // const receiverSocketId = onlineUsers.get(receiver.toString());

      // console.log("Receiver Socket ID:", receiverSocketId);
      // if (receiverSocketId) {
      //   io.to(receiverSocketId).emit("new-notification", notification);
      // }
      // console.log("Notification sent to socket:", receiverSocketId);

      io.to(receiver.toString()).emit("new-notification", notification);

      return notification;
    } catch (error) {
      console.log(error);
    }
  }

  async getNotifications(req, res) {
    try {
      const notifications = await Notification.find({
        receiver: req.user.id,
      })
        .sort({ createdAt: -1 })
        .populate("sender", "name image");

      return res.status(200).json({
        success: true,
        notifications,
      });
    } catch (error) {
      console.log("GET NOTIFICATIONS ERROR:", error);
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async markAsRead(req, res) {
    try {
      await Notification.findByIdAndUpdate(req.params.id, {
        isRead: true,
      });

      return res.status(200).json({
        success: true,
        message: "Notification marked as read",
      });
    } catch (error) {
      console.log("MARK READ ERROR",error);
      
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async deleteNotification(req, res) {
    try {
      await Notification.findByIdAndDelete(req.params.id);

      return res.status(200).json({
        success: true,
        message: "Notification deleted",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
}

module.exports = new NotificationController();
