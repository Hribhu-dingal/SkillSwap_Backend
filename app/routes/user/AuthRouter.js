const express = require("express");
const passport = require("passport");
const router = express.Router();
const ImageUpload = require("../../middleware/multer");
const AuthController = require("../../controller/user/AuthController");
const { authenticateUser } = require("../../middleware/auth");


router.post("/register",ImageUpload.single("image"), AuthController.register);
router.post("/login", AuthController.login);
// OAuth
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);
router.get(
  "/google/callback",

  passport.authenticate("google", {
    session: false,
  }),

  AuthController.googleAuthCallback,
);
router.post("/refresh-token",AuthController.refreshToken);
router.post("/logout",authenticateUser,AuthController.logout);

module.exports = router