const express = require("express");
const router = express.Router();
const ImageUpload = require("../../middleware/multer");
const { authenticateUser } = require("../../middleware/auth");
const SkillCategoryController = require("../../controller/user/SkillCategoryController");


router.get(
  "/skill-categories",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  SkillCategoryController.getAllCategories,
);

router.get("/skill-categories/:id", SkillCategoryController.getCategory);



module.exports = router