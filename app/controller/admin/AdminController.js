const { User } = require("../../model/user");
const Skill = require("../../model/skills");
const Booking = require("../../model/booking");
const Review = require("../../model/review");
const Notification = require("../../model/notification");
const SkillCategory = require("../../model/skillCategory");
const slug = require("slugify");

class AdminController {
  // USERS
  async getAllUsers(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 5;
      const skip = (page - 1) * limit;

      const users = await User.find({ role: "user" })
        .select("-password -refreshTokens")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalUsers = await User.countDocuments();

      return res.status(200).json({
        success: true,
        currentPage: page,
        totalPages: Math.ceil(totalUsers / limit),
        totalUsers: totalUsers,
        users,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async blockUser(req, res) {
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        {
          isBlocked: true,
        },
        {
          new: true,
        },
      );

      return res.status(200).json({
        success: true,
        message: "User blocked",
        user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async unblockUser(req, res) {
    try {
      const user = await User.findByIdAndUpdate(
        req.params.id,
        {
          isBlocked: false,
        },
        {
          new: true,
        },
      );

      return res.status(200).json({
        success: true,
        message: "User unblocked",
        user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // SKILLS
  async createSkill(req, res) {
    try {
      const { name, category, description } = req.body;

      // VALIDATION

      if (!name || !category) {
        return res.status(400).json({
          success: false,
          message: "Name and category are required",
        });
      }

      // CHECK DUPLICATE

      const existingSkill = await Skill.findOne({
        name: name.trim(),
      });

      if (existingSkill) {
        return res.status(409).json({
          success: false,
          message: "Skill already exists",
        });
      }

      let image = "";

      if (req.file) {
        image = req.file.path;
      }

      // CREATE SKILL

      const skill = await Skill.create({
        name,
        slug: slug(name, {
          lower: true,
          strict: true,
        }),
        category,
        description,
        image,
      });

      return res.status(201).json({
        success: true,

        message: "Skill created successfully",

        skill,
      });
    } catch (error) {
      console.log("CREATE SKILL ERROR:", error);

      return res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Server error",
      });
    }
  }

  async getAllSkills(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      const skills = await Skill.find()
        .populate("category")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalSkills = await Skill.countDocuments();

      return res.status(200).json({
        success: true,
        currentPage: page,
        totalSkills,
        totalPages: Math.ceil(totalSkills / limit),
        totalSkills: totalSkills,
        skills,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async updateSkill(req, res) {
    try {
      const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!skill) {
        return res.status(404).json({
          success: false,
          message: "Skill not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Skill updated successfully",
        skill,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async deleteSkill(req, res) {
    try {
      const skill = await Skill.findByIdAndDelete(req.params.id);

      if (!skill) {
        return res.status(404).json({
          success: false,
          message: "Skill not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Skill deleted successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async approveSkill(req, res) {
    try {
      const skill = await Skill.findByIdAndUpdate(
        req.params.id,
        {
          isApproved: true,
        },
        {
          new: true,
        },
      );

      return res.status(200).json({
        success: true,
        message: "Skill approved",
        skill,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async deleteSkill(req, res) {
    try {
      await Skill.findByIdAndDelete(req.params.id);

      return res.status(200).json({
        success: true,
        message: "Skill removed",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // SKILL CATEGORY
  async createCategory(req, res) {
    try {
      const { name, description } = req.body;

      const existingCategory = await SkillCategory.findOne({
        name,
      });

      if (existingCategory) {
        return res.status(409).json({
          success: false,
          message: "Category already exists",
        });
      }

      let image = "";

      if (req.file) {
        image = req.file.path;
      }

      const category = await SkillCategory.create({
        name,
        description,
        slug: slug(name, {
          lower: true,
          strict: true,
        }),
        image,
      });

      return res.status(201).json({
        success: true,
        message: "Category created successfully",
        category,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async getAllCategories(req, res) {
    try {
      const page = Number(req.query.page) || 1;

      const limit = Number(req.query.limit) || 5;

      const skip = (page - 1) * limit;

      const categories = await SkillCategory.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await SkillCategory.countDocuments();

      return res.status(200).json({
        success: true,

        categories,

        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async updateCategory(req, res) {
    try {
      const category = await SkillCategory.findById(req.params.id);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      const { name, description, isActive } = req.body;

      if (name) {
        category.name = name;

        category.slug = slug(name, {
          lower: true,
          strict: true,
        });
      }

      if (description) {
        category.description = description;
      }

      if (typeof isActive === "boolean") {
        category.isActive = isActive;
      }

      if (req.file) {
        category.image = req.file.path;
      }

      await category.save();

      return res.status(200).json({
        success: true,
        message: "Category updated successfully",
        category,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async deleteCategory(req, res) {
    try {
      const category = await SkillCategory.findById(req.params.id);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      await category.deleteOne();

      return res.status(200).json({
        success: true,
        message: "Category deleted successfully",
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // BOOKINGS / SESSIONS
  async getAllSessions(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const sessions = await Booking.find()
        .populate("learner", "name email")
        .populate("teacher", "name email")
        .populate("skill", "name")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalSessions = await Booking.countDocuments();

      return res.status(200).json({
        success: true,
        currentPage: page,
        totalPages: Math.ceil(totalSessions / limit),
        totalSessions: totalSessions,
        sessions,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async getSessionLogs(req, res) {
    try {
      const session = await Booking.findById(req.params.id).populate(
        "learner teacher skill",
      );

      return res.status(200).json({
        success: true,
        session,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // REVIEWS
  async getAllReviews(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = parseInt(req.query.limit) || 10;

      const skip = (page - 1) * limit;

      const reviews = await Review.find()
        .populate("reviewer", "name")
        .populate("reviewee", "name")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit);

      const totalReviews = await Review.countDocuments();

      return res.status(200).json({
        success: true,
        currentPage: page,
        totalPages: Math.ceil(totalReviews / limit),
        totalReviews: totalReviews,
        reviews,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async deleteReview(req, res) {
    try {
      await Review.findByIdAndDelete(req.params.id);

      return res.status(200).json({
        success: true,
        message: "Review removed",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  async flaggedReviews(req, res) {
    try {
      const reviews = await Review.find({
        isFlagged: true,
      });

      return res.status(200).json({
        success: true,
        reviews,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // ANALYTICS
  async dashboardAnalytics(req, res) {
    try {
      // TOTAL USERS

      const totalUsers = await User.countDocuments();

      // TOTAL SESSIONS

      const totalSessions = await Booking.countDocuments();

      // COMPLETED SESSIONS

      const completedSessions = await Booking.countDocuments({
        status: "completed",
      });

      // PENDING SESSIONS

      const pendingSessions = await Booking.countDocuments({
        status: "pending",
      });

      // CANCELLED SESSIONS

      const cancelledSessions = await Booking.countDocuments({
        status: "cancelled",
      });

      // TOTAL REVIEWS

      const totalReviews = await Review.countDocuments();

      // ACTIVE USERS (LAST 24 HOURS)

      const activeUsers = await User.countDocuments({
        lastActive: {
          $gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      });

      // POPULAR SKILLS

      const popularSkills = await Booking.aggregate([
        {
          $group: {
            _id: "$skill",

            count: {
              $sum: 1,
            },
          },
        },

        {
          $lookup: {
            from: "skills",
            localField: "_id",
            foreignField: "_id",
            as: "skillData",
          },
        },

        {
          $unwind: "$skillData",
        },

        {
          $project: {
            _id: 1,
            count: 1,
            name: "$skillData.name",
          },
        },

        {
          $sort: {
            count: -1,
          },
        },

        {
          $limit: 5,
        },
      ]);

      return res.status(200).json({
        success: true,

        analytics: {
          totalUsers,
          totalSessions,
          completedSessions,
          pendingSessions,
          cancelledSessions,
          totalReviews,
          activeUsers,
          popularSkills,
        },
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
}

module.exports = new AdminController();
