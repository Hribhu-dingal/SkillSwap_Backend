const Booking = require("../../model/booking");
const { User } = require("../../model/user");
const { debitTokens, creditTokens } = require("../../services/wallet.services");
const NotificationController = require("./NotificationController");

class BookingController {
  // CREATE BOOKING
  async createBooking(req, res) {
    try {
      console.log("req.user:", req.user);
      const {
        teacher,
        skill,
        title,
        description,
        startTime,
        endTime,
        duration,
      } = req.body;

      const learner = req.user.id;

      // Prevent self booking
      if (learner === teacher) {
        return res.status(400).json({
          success: false,
          message: "You cannot book your own session",
        });
      }

      // Check teacher exists
      const teacherUser = await User.findById(teacher);

      if (!teacherUser) {
        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      // Check overlapping sessions
      const existingBooking = await Booking.findOne({
        teacher,
        status: { $in: ["pending", "confirmed", "ongoing"] },
        startTime: { $lt: new Date(endTime) },
        endTime: { $gt: new Date(startTime) },
      });

      if (existingBooking) {
        return res.status(400).json({
          success: false,
          message: "Selected time slot is already booked",
        });
      }

      // FIRST: Check & deduct learner tokens
      await debitTokens({
        userId: learner,
        amount: 10,
        source: "learning",
        description: "Booked learning session",
      });

      // Reward teacher tokens
      await creditTokens({
        userId: teacher,
        amount: 10,
        source: "teaching",
        description: "Teaching session reward",
      });

      // Create booking ONLY after wallet success
      const booking = await Booking.create({
        learner,
        teacher,
        skill,
        title,
        description,
        startTime,
        endTime,
        duration,
        status: "confirmed",
      });

      const learnerUser = await User.findById(learner);

      // Send notification (after booking success)
      await NotificationController.createNotification(
        learner,
        teacher,
        "New Session Request",
        `${learnerUser.name} wants to book a session with you`,
        "booking",
      );

      // Populate booking
      const populatedBooking = await Booking.findById(booking._id)
        .populate("learner", "name image")
        .populate("teacher", "name image reputation")
        .populate("skill", "name");

      return res.status(201).json({
        success: true,
        message: "Booking created successfully",
        booking: populatedBooking,
      });
    } catch (error) {
      console.log("CREATE BOOKING ERROR:", error);

      // Wallet error handling
      if (error.message === "Insufficient balance") {
        return res.status(400).json({
          success: false,
          message: "Not enough skill tokens",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET MY BOOKINGS
  async getMyBookings(req, res) {
    try {
      const bookings = await Booking.find({
        $or: [
          {
            learner: req.user.id,
          },

          {
            teacher: req.user.id,
          },
        ],
      })
        .populate("learner", "name image")
        .populate("teacher", "name image")
        .populate("skill")
        .sort({
          startTime: 1,
        });

      return res.status(200).json({
        success: true,
        bookings,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // CANCEL BOOKING
  async cancelBooking(req, res) {
    try {
      const { id } = req.params;

      const booking = await Booking.findById(id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      booking.status = "cancelled";

      await booking.save();

      return res.status(200).json({
        success: true,
        message: "Booking cancelled",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // RESCHEDULE BOOKING
  async rescheduleBooking(req, res) {
    try {
      const { bookingId } = req.params;

      const { startTime, endTime } = req.body;

      const booking = await Booking.findById(bookingId);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      booking.startTime = startTime;

      booking.endTime = endTime;

      booking.status = "rescheduled";

      await booking.save();

      return res.status(200).json({
        success: true,
        message: "Booking rescheduled",
        booking,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async startSession(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      // only teacher or learner

      if (
        booking.teacher.toString() !== req.user.id &&
        booking.learner.toString() !== req.user.id
      ) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized",
        });
      }

      booking.status = "ongoing";

      await booking.save();

      return res.status(200).json({
        success: true,
        message: "Session started",
        booking,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async completeSession(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      // only teacher can complete

      if (booking.teacher.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Only teacher can complete session",
        });
      }

      // must be ongoing

      if (booking.status !== "ongoing") {
        return res.status(400).json({
          success: false,
          message: "Session is not ongoing",
        });
      }

      booking.status = "completed";

      await booking.save();

      // OPTIONAL:
      // reward streaks here
      // reward achievements here
      // send notification here

      return res.status(200).json({
        success: true,
        message: "Session completed successfully",
        booking,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
}

module.exports = new BookingController();
