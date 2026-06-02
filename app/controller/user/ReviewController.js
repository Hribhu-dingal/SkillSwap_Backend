const Review = require("../../model/review");
const Booking = require("../../model/booking");
const { updateUserReputation } = require("../../services/reputation.services");
const {
  reduceTrustScore,
  increaseTrustScore,
} = require("../../services/trust.services");
const TrustScore = require("../../model/trustScore");
const NotificationController = require("./NotificationController");

class ReviewController {
  // CREATE REVIEW

  async createReview(req, res) {
     console.log("CREATE NOTIFICATION CALLED");
    try {
      const { bookingId, rating, feedback, tags } = req.body;
      // console.log("Request body",req.body);

      const booking = await Booking.findById(bookingId);
      // console.log("booking in create review" , booking);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      // only completed sessions

      if (booking.status !== "completed") {
        return res.status(400).json({
          success: false,
          message: "Only completed sessions can be reviewed",
        });
      }

      // prevent duplicate review

      const existingReview = await Review.findOne({
        booking: bookingId,
      });

      if (existingReview) {
        return res.status(400).json({
          success: false,
          message: "Review already submitted",
        });
      }

      // only learner can review

      if (booking.learner.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized",
        });
      }

      // detect suspicious ratings

      let fraudScore = 0;

      if (rating === 1) {
        fraudScore += 5;
      }

      if (rating === 5) {
        fraudScore += 2;
      }

      if (feedback && feedback.length < 5) {
        fraudScore += 3;
      }

      const review = await Review.create({
        booking: booking._id,
        reviewer: req.user.id,
        reviewee: booking.teacher,
        skill: booking.skill,
        rating,
        feedback,
        tags,
        fraudScore,
        isFlagged: fraudScore >= 7,
      });

      // CREATE NOTIFICATION
      await NotificationController.createNotification(
        req.user.id,
        booking.teacher,
        "New Review Received",
        `${req.user.name} left a review on your session`,
        "review",
      );

      // update reputation

      await updateUserReputation(booking.teacher);

      // trust system

      if (fraudScore >= 7) {
        await reduceTrustScore(req.user.id, 10);
      } else {
        await increaseTrustScore(req.user.id, 1);
      }

      return res.status(201).json({
        success: true,
        message: "Review submitted successfully",
        review,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET USER REVIEWS

  async getUserReviews(req, res) {
    try {
      const { id } = req.params;
      // console.log("userID",id);
      const reviews = await Review.find({
        reviewee: id,
      })
        .populate("reviewer", "name image")
        .populate("skill", "name")
        .sort({
          createdAt: -1,
        });

      // console.log("user review",reviews);

      return res.status(200).json({
        success: true,
        reviews,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET MY TRUST SCORE

  async getMyTrustScore(req, res) {
    try {
      const trust = await TrustScore.findOne({
        user: req.user.id,
      });

      return res.status(200).json({
        success: true,
        trust,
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

module.exports = new ReviewController();
