const Skill = require("../../model/skills");
const { User } = require("../../model/user");
const slug = require("slugify");

class SkillController {
// GET ALL SKILLS

  async getAllSkills(req, res) {
    try {
      const skills = await Skill.find()
        .populate("category")

      return res.status(200).json({
        success: true,
        skills: skills,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // 
  async getSingleSkill(req, res) {
  try {
    const { id } = req.params;

    const skill = await Skill.findById(id)
      .populate("category");

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    return res.status(200).json({
      success: true,
      skill,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
}

  // SEARCH SKILLS

  async searchSkills(req, res) {
    try {
      const { keyword } = req.query;

      const skills = await Skill.find({
        $or: [
          {
            name: {
              $regex: keyword,
              $options: "i",
            },
          },

          {
            tags: {
              $regex: keyword,
              $options: "i",
            },
          },
        ],
      }).populate("category");

      return res.status(200).json({
        success: true,
        skills,
      });
    } catch (error) {
      console.log(error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET SKILLS BY CATEGORY

  async getSkillsByCategory(req, res) {
    try {
      const { categoryId } = req.params;

      const skills = await Skill.find({
        category: categoryId,
      }).populate("category");

      return res.status(200).json({
        success: true,
        skills,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // TRENDING SKILLS

  async getTrendingSkills(req, res) {
    try {
      const skills = await Skill.find({
        isTrending: true,
      })
        .sort({ popularityScore: -1 })
        .limit(10);

      return res.status(200).json({
        success: true,
        skills,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // POPULAR INSTRUCTORS

  async getPopularInstructors(req, res) {
    try {
      const instructors = await User.find({
        reputation: { $gte: 50 },
        isBlocked: false,
      })
        .sort({ reputation: -1 })
        .limit(10)
        .select("-password -refreshTokens");

      return res.status(200).json({
        success: true,
        instructors,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
}

module.exports = new SkillController();
