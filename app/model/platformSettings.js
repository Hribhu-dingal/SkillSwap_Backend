const mongoose = require("mongoose");

const platformSettingsSchema =
  new mongoose.Schema(
    {
      tokenRewardPerSession: {
        type: Number,
        default: 10,
      },

      tokenCostPerLearning: {
        type: Number,
        default: 5,
      },

      dailyTokenLimit: {
        type: Number,
        default: 100,
      },

      enableChat: {
        type: Boolean,
        default: true,
      },

      enableVideoSessions: {
        type: Boolean,
        default: true,
      },

      enableWallet: {
        type: Boolean,
        default: true,
      },

      enableAIRecommendations: {
        type: Boolean,
        default: true,
      },

      platformName: {
        type: String,
        default: "SkillSwap+",
      },

      logo: {
        type: String,
        default: "",
      },

      primaryColor: {
        type: String,
        default: "#6366f1",
      },

      openAIRequestLimit: {
        type: Number,
        default: 1000,
      },
    },
    {
      timestamps: true,
    }
  );

const PlatformSettingsModel = mongoose.model(
  "PlatformSettings",
  platformSettingsSchema
);

module.exports = PlatformSettingsModel