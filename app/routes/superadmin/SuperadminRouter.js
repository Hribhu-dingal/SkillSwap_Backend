const express = require("express");
const router = express.Router();
const { authenticateUser, authorizeRoles } = require("../../middleware/auth");
const SuperadminController = require("../../controller/superadmin/SuperadminController");

// PLATFORM SETTINGS

router.get(
  "/settings",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.getPlatformSettings,
);

router.patch(
  "/settings",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.updatePlatformSettings,
);

// FRAUD REPORTS

router.get(
  "/fraud-reports",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.getFraudReports,
);

// ADMIN LOGS

router.get(
  "/admin-logs",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.getAdminLogs,
);

// FEATURED PROFILES

router.get(
  "/featured-profiles",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.getFeaturedProfiles,
);

// SUBSCRIPTIONS

router.get(
  "/subscriptions",
  authenticateUser,
  authorizeRoles("superadmin"),
  SuperadminController.getSubscriptions,
);

module.exports = router;
