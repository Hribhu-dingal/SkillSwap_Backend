const express= require("express");
const VideoSessionController = require("../../controller/user/VideoSessionController");
const router = express.Router()

router.get("/video/token", VideoSessionController.generateToken);

module.exports = router