const SkillCategory = require("../../model/skillCategory");

class SkillCategoryController {

  async getAllCategories(req, res) {
    try {
      const page = Number(req.query.page) || 1;

      const limit = Number(req.query.limit) || 10;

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

  // GET SINGLE CATEGORY

  async getCategory(req, res) {
    try {
      const category = await SkillCategory.findById(req.params.id);

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      return res.status(200).json({
        success: true,
        category,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

}

module.exports = new SkillCategoryController();
