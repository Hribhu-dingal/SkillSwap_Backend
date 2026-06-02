const express = require("express");
const router = express.Router();
const ImageUpload = require("../../middleware/multer");
const { authenticateUser, authorizeRoles } = require("../../middleware/auth");
const AdminController = require("../../controller/admin/AdminController");

// USER MANAGEMENT
router.get(
  "/users",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getAllUsers,
);

router.patch(
  "/users/block/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.blockUser,
);

router.patch(
  "/users/unblock/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.unblockUser,
);

// SKILL MANAGEMENT

router.post(
  "/skill/create",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  ImageUpload.single("image"),
  AdminController.createSkill,
);
router.put(
  "/skill/update/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  ImageUpload.single("image"),
  AdminController.updateSkill,
);
router.delete(
  "/skill/delete/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.deleteSkill,
);
router.get(
  "/skills",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getAllSkills,
);

router.patch(
  "/skills/approve/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.approveSkill,
);

router.delete(
  "/skills/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.deleteSkill,
);

// SKILL CATEGORY
router.post(
  "/skill-categories/create",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  ImageUpload.single("image"),
  AdminController.createCategory,
);

router.get(
  "/skill-categories",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getAllCategories,
);
router.put(
  "/skill-categories/update/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  ImageUpload.single("image"),
  AdminController.updateCategory,
);

router.delete(
  "/skill-categories/delete/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.deleteCategory,
);

// SESSION MONITORING
router.get(
  "/sessions",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getAllSessions,
);

router.get(
  "/sessions/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getSessionLogs,
);

// REVIEW MODERATION
router.get(
  "/reviews",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.getAllReviews,
);

router.get(
  "/reviews/flagged",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.flaggedReviews,
);

router.delete(
  "/review/delete/:id",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.deleteReview,
);

// ANALYTICS

router.get(
  "/analytics",
  authenticateUser,
  authorizeRoles("admin", "superadmin"),
  AdminController.dashboardAnalytics,
);

module.exports = router;
