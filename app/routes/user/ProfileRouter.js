const express = require("express");
const router = express.Router();
const ImageUpload = require("../../middleware/multer");
const { authenticateUser } = require("../../middleware/auth");
const ProfileController = require("../../controller/user/ProfileController");

router.get("/users",authenticateUser,ProfileController.getUsers)
router.get("/user/:id",authenticateUser, ProfileController.getUserById);
router.put(
  "/complete-profile",
  authenticateUser,
  ImageUpload.single("image"),
  ProfileController.completeProfile,
);

router.get("/profile", authenticateUser, ProfileController.getProfile);
router.put(
  "/profile/update",
  authenticateUser,
  ImageUpload.single("image"),
  ProfileController.updateProfile,
);

router.post(
  "/portfolio",
  authenticateUser,
  ImageUpload.single("file"),
  ProfileController.uploadPortfolio,
);

router.delete(
  "/portfolio/:id",
  authenticateUser,
  ProfileController.deletePortfolio,
);

module.exports = router;
