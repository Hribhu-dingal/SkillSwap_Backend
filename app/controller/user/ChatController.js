const Message = require("../../model/message");
const { getIO, onlineUsers } = require("../../socket/socket");

class ChatController {
  // SAVE MESSAGE

  async saveMessage(req, res) {
    try {
      const message = await Message.create({
        sender: req.user.id,
        receiver: req.body.receiver,
        booking: req.body.booking,
        message: req.body.message,
        messageType: req.body.messageType || "text",
        fileUrl: req.body.fileUrl || "",
      });

      const populatedMessage = await Message.findById(message._id)
        .populate("sender", "name image")
        .populate("receiver", "name image");

      const io = getIO();
      
      io.emit("receive-message", populatedMessage);

      const receiverSocketId = onlineUsers.get(
        req.body.receiver.toString()
      );

      if (receiverSocketId) {
        io.to(receiverSocketId).emit(
          "receive-message",
          populatedMessage
        );
      }

      return res.status(201).json({
        success: true,
        message: populatedMessage,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Failed to save message",
      });
    }
  }

  // CHAT HISTORY

  async getMessages(req, res) {
    try {
      const { receiverId } = req.params;

      const messages = await Message.find({
        $or: [
          {
            sender: req.user.id,
            receiver: receiverId,
          },
          {
            sender: receiverId,
            receiver: req.user.id,
          },
        ],
      })
        .populate("sender", "name image")
        .populate("receiver", "name image")
        .sort({
          createdAt: 1,
        });

      return res.status(200).json({
        success: true,
        messages,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Failed to get messages",
      });
    }
  }
}

module.exports = new ChatController();