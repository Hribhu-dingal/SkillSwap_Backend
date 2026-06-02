const express = require("express");
const router = express.Router();
const { authenticateUser } = require("../../middleware/auth");
const ReviewController = require("../../controller/user/ReviewController");

router.post("/review/create", authenticateUser, ReviewController.createReview);

router.get(
  "/review/user/:id",
  authenticateUser,
  ReviewController.getUserReviews,
);

router.get("/trust-score", authenticateUser, ReviewController.getMyTrustScore);

module.exports = router;
