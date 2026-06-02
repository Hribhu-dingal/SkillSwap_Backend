const { User } = require("../../model/user");

class ProfileController {
  // GET ALL USERS
  async getUsers(req, res) {
    try {
      const users = await User.find({ role: "user" })
        .populate("skillsOffered.skill")
        .populate("skillsWanted.skill");

      return res.status(200).json({
        success: true,
        users,
      });
    } catch (error) {
      console.log("GET USER ERROR", error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // GET SINGLE USER
  async getUserById(req, res) {
    try {
      const { id } = req.params;

      const user = await User.findById(id)
        .populate("skillsOffered.skill")
        .populate("skillsWanted.skill");

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.log("GET SINGLE USER ERROR", error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }
  // complete profile
  async completeProfile(req, res) {
    try {
      const updates = {
        bio: req.body.bio,
        location: req.body.location,
      };

      // SKILLS OFFERED

      if (req.body.skillsOffered) {
        const parsedSkillsOffered = JSON.parse(req.body.skillsOffered);

        updates.skillsOffered = parsedSkillsOffered.map((skillId) => ({
          skill: skillId,
          proficiency: "Beginner",
        }));
      }

      // SKILLS WANTED

      if (req.body.skillsWanted) {
        const parsedSkillsWanted = JSON.parse(req.body.skillsWanted);

        updates.skillsWanted = parsedSkillsWanted.map((skillId) => ({
          skill: skillId,
          proficiency: "Beginner",
        }));
      }

      updates.profileCompleted = true;

      const user = await User.findByIdAndUpdate(req.user.id, updates, {
        new: true,
        runValidators: true,
      })
        .select("-password -refreshTokens")
        .populate("skillsOffered.skill", "name")
        .populate("skillsWanted.skill", "name");

      return res.status(200).json({
        success: true,
        message: "Profile completed successfully",
        user,
      });
    } catch (error) {
      console.log("COMPLETE PROFILE ERROR:", error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // get profile
  async getProfile(req, res) {
    try {
      // console.log("req.user", req.user);

      const user = await User.findById(req.user.id)
        .select("-password -refreshTokens")
        .populate("skillsOffered.skill", "name");
      0;
      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.log("PROFILE ERROR", error);

      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  //   update profile
  async updateProfile(req, res) {
    try {
      const { name, bio, skillsOffered, skillsWanted, availability } = req.body;

      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      if (req.file) {
        user.image = req.file.path;
      }

      if (name) user.name = name;
      if (bio) user.bio = bio;
      if (skillsOffered) user.skillsOffered = skillsOffered;
      if (skillsWanted) user.skillsWanted = skillsWanted;
      if (availability) user.availability = availability;

      if (
        user.bio?.trim() &&
        user.skillsOffered?.length > 0 &&
        user.skillsWanted?.length > 0 &&
        user.availability?.length > 0
      ) {
        user.profileCompleted = true;
      } else {
        user.profileCompleted = false;
      }

      await user.save();

      const safeUser = {
        id: user._id,
        name: user.name,
        email: user.email,
        image: user.image,
        bio: user.bio,
        skillsOffered: user.skillsOffered,
        skillsWanted: user.skillsWanted,
        availability: user.availability,
        profileCompleted: user.profileCompleted,
      };

      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: safeUser,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Server error",
      });
    }
  }

  // UPLOAD PORTFOLIO

  async uploadPortfolio(req, res) {
    try {
      const { title, description, fileType } = req.body;

      const fileUrl = req.file.path;

      const user = await User.findById(req.user.id);

      user.portfolio.push({
        title,
        description,
        fileUrl,
        fileType,
      });

      await user.save();

      res.status(200).json({
        success: true,
        message: "Portfolio uploaded",
        portfolio: user.portfolio,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // DELETE PORTFOLIO

  async deletePortfolio(req, res) {
    try {
      const { portfolioId } = req.params;

      const user = await User.findById(req.user.id);

      user.portfolio = user.portfolio.filter(
        (item) => item._id.toString() !== portfolioId,
      );

      await user.save();

      res.status(200).json({
        success: true,
        message: "Portfolio deleted",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProfileController();
