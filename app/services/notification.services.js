const Notification = require("../model/notification");

const { getIO } = require("../socket/socket");

const createNotification = async ({
  receiver,
  sender = null,
  type,
  title,
  message,
  link = "",
}) => {
  // save DB notification

  const notification = await Notification.create({
    receiver,
    sender,
    type,
    title,
    message,
    link,
  });

  // realtime socket emit

  const io = getIO();

  io.to(receiver.toString()).emit("new-notification", notification);

  return notification;
};

module.exports = {
  createNotification,
};
