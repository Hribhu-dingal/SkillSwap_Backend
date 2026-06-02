const PlatformSettings = require("../../model/platformSettings");

const AdminLog = require("../../model/adminLog");

const FraudReport = require("../../model/fraudReport");

const Subscription = require("../../model/subscription");

const FeaturedProfile = require("../../model/featuredProfile");

class SuperAdminController {

  // PLATFORM SETTING
  async getPlatformSettings(req, res) {
    try {
      let settings = await PlatformSettings.findOne();

      if (!settings) {
        settings = await PlatformSettings.create({});
      }

      return res.status(200).json({
        success: true,
        settings,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }

  async updatePlatformSettings(req, res) {
    try {
      let settings = await PlatformSettings.findOne();

      if (!settings) {
        settings = await PlatformSettings.create(req.body);
      } else {
        Object.assign(settings, req.body);

        await settings.save();
      }

      return res.status(200).json({
        success: true,
        settings,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }


  // FRAUD REPORTS
  async getFraudReports(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const reports = await FraudReport.find()
        .populate("reportedUser", "name email")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalReports = await FraudReport.countDocuments();

      return res.status(200).json({
        success: true,

        currentPage: page,

        totalPages: Math.ceil(totalReports / limit),

        totalReports,

        reports,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }


  // ADMIN LOGS
  async getAdminLogs(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const logs = await AdminLog.find()
        .populate("admin", "name email")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalLogs = await AdminLog.countDocuments();

      return res.status(200).json({
        success: true,

        currentPage: page,

        totalPages: Math.ceil(totalLogs / limit),

        totalLogs,

        logs,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }


  // FEATURED PROFILES
  async getFeaturedProfiles(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const profiles = await FeaturedProfile.find()
        .populate("user", "name image reputation")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalProfiles = await FeaturedProfile.countDocuments();

      return res.status(200).json({
        success: true,

        currentPage: page,

        totalPages: Math.ceil(totalProfiles / limit),

        totalProfiles,

        profiles,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }


  // SUBSCRIPTIONS

  async getSubscriptions(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const subscriptions = await Subscription.find()
        .populate("user", "name email")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalSubscriptions = await Subscription.countDocuments();

      return res.status(200).json({
        success: true,

        currentPage: page,

        totalPages: Math.ceil(totalSubscriptions / limit),

        totalSubscriptions,

        subscriptions,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
      });
    }
  }
}

module.exports = new SuperAdminController();