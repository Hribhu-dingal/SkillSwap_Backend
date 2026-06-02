const { RtcTokenBuilder, RtcRole } = require("agora-token");

const APP_ID = process.env.AGORA_APP_ID;
const APP_CERTIFICATE = process.env.AGORA_CERTIFICATE;

class VideoSessionController {
  async generateToken(req, res) {
    try {
      const { channelName, uid } = req.query;

      if (!channelName || !uid) {
        return res.status(400).json({
          success: false,
          message: "channelName and uid are required",
        });
      }

      if (!APP_ID || !APP_CERTIFICATE) {
        return res.status(500).json({
          success: false,
          message: "Agora credentials not configured",
        });
      }

      const role = RtcRole.PUBLISHER;

      const expirationTimeInSeconds = 3600;

      const currentTimestamp = Math.floor(Date.now() / 1000);

      const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;

      const token = RtcTokenBuilder.buildTokenWithUid(
        APP_ID,
        APP_CERTIFICATE,
        channelName,
        uid,
        role,
        privilegeExpiredTs,
      );

      return res.status(200).json({
        success: true,
        token,
        appId: APP_ID,
        channelName,
      });
    } catch (error) {
      console.log("AGORA TOKEN ERROR:", error);

      return res.status(500).json({
        success: false,
        message: "Token generation failed",
      });
    }
  }

  async startSession(req, res) {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "ongoing";
    await booking.save();

    // optional: socket notification
    const io = getIO();
    io.to(booking.teacher.toString()).emit("session-started", booking);
    io.to(booking.learner.toString()).emit("session-started", booking);

    return res.json({
      success: true,
      message: "Session started",
    });
  }

  async endSession(req, res) {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    booking.status = "completed";
    await booking.save();

    const io = getIO();
    io.to(booking.teacher.toString()).emit("session-ended", booking);
    io.to(booking.learner.toString()).emit("session-ended", booking);

    return res.json({
      success: true,
      message: "Session ended",
    });
  }

  async joinSession(req, res) {
    const { bookingId } = req.body;
    const userId = req.user.id;

    const booking = await Booking.findById(bookingId);

    if (booking.teacher.toString() === userId) {
      booking.teacherJoined = true;
    }

    if (booking.learner.toString() === userId) {
      booking.learnerJoined = true;
    }

    await booking.save();

    return res.json({
      success: true,
      message: "Joined session",
      booking,
    });
  }
}

module.exports = new VideoSessionController();
