const express = require("express");
const router = express.Router();
const ImageUpload = require("../../middleware/multer");
const { authenticateUser } = require("../../middleware/auth");
const SkillController = require("../../controller/user/SkillController");


router.get("/skills", SkillController.getAllSkills);

router.get("/skills/:id", SkillController.getSingleSkill);

router.get("/skill/search", SkillController.searchSkills);

router.get("/skill/trending", SkillController.getTrendingSkills);

router.get("/popular-instructors", SkillController.getPopularInstructors);

router.get("/category/:id", SkillController.getSkillsByCategory);

module.exports = router;