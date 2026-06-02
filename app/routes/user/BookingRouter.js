const express = require("express");
const router = express.Router();
const { authenticateUser } = require("../../middleware/auth");
const BookingController = require("../../controller/user/BookingController");



router.post("/booking/create", authenticateUser, BookingController.createBooking);

router.get("/my-bookings", authenticateUser, BookingController.getMyBookings);

router.patch(
  "/booking/cancel/:id",
  authenticateUser,
  BookingController.cancelBooking,
);

router.patch(
  "/reschedule/:id",
  authenticateUser,
  BookingController.rescheduleBooking,
);

router.patch(
  "/session/start/:id",
  authenticateUser,
  BookingController.startSession
);

router.patch(
  "/session/complete/:id",
  authenticateUser,
  BookingController.completeSession
);

module.exports = router;
