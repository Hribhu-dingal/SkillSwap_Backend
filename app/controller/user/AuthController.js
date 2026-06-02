const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, loginValidation, registerValidation } = require("../../model/user");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../helper/AccessRefreshToken");
const Wallet = require("../../model/wallet");

class AuthController {
  // register
  async register(req, res) {
    try {
      const { error } = registerValidation.validate(req.body);

      if (error) {
        return res.status(400).json({
          statusCode: 400,
          success: false,
          message: error.details[0].message,
        });
      }

      const { name, email, password } = req.body;

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(409).json({
          statusCode: 409,
          success: false,
          message: "User already exists",
        });
      }

      let imageUrl = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

      if (req.file && req.file.path) {
        imageUrl = req.file.path;
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        image: imageUrl,
      });

      await Wallet.create({
        user: user._id,
      });

      return res.status(201).json({
        statusCode: 201,
        success: true,
        message: "Registration successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          profileCompleted: user.profileCompleted,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        success: false,
        message: "Server error",
      });
    }
  }

  // login
  async login(req, res) {
    try {
      const { error } = loginValidation.validate(req.body);

      if (error) {
        return res.status(400).json({
          statusCode: 400,
          success: false,
          message: error.details[0].message,
        });
      }

      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(404).json({
          statusCode: 404,
          success: false,
          message: "Invalid credentials",
        });
      }

      if (user.isBlocked) {
        return res.status(403).json({
          statusCode: 403,
          success: false,
          message: "Account blocked",
        });
      }

      if (!user.password) {
        return res.status(400).json({
          success: false,
          message: "Please login using Google",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({
          statusCode: 401,
          success: false,
          message: "Invalid credentials",
        });
      }

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      user.refreshTokens.push(refreshToken);
      user.lastActive = new Date();

      await user.save();

      return res.status(200).json({
        statusCode: 200,
        success: true,
        message: "Login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          skillTokens: user.skillTokens,
          reputation: user.reputation,
          badges: user.badges,
          profileCompleted: user.profileCompleted,
        },
        role: user.role,
        accessToken,
        refreshToken,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        statusCode: 500,
        success: false,
        message: "Server error",
      });
    }
  }

  // google login
  async googleAuthCallback(req, res) {
    try {
      const user = req.user;

      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      if (!user.refreshTokens.includes(refreshToken)) {
        user.refreshTokens.push(refreshToken);
      }

      user.lastActive = new Date();

      await user.save();

      return res.status(200).json({
        success: true,
        message: "Google login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          skillTokens: user.skillTokens,
          reputation: user.reputation,
          badges: user.badges,
          profileCompleted: user.profileCompleted,
        },
        accessToken,
        refreshToken,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Google authentication failed",
      });
    }
  }

  //refresh token
  async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return res.status(401).json({
          success: false,
          message: "Refresh token required",
        });
      }

      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET);

      const user = await User.findById(decoded.id);

      if (!user || !user.refreshTokens.includes(refreshToken)) {
        return res.status(403).json({
          success: false,
          message: "Invalid refresh token",
        });
      }

      const newAccessToken = generateAccessToken(user);

      return res.status(200).json({
        success: true,
        accessToken: newAccessToken,
      });
    } catch (error) {
      console.log(error);
      return res.status(403).json({
        success: false,
        message: "Invalid or expired refresh token",
      });
    }
  }

  // logout
  async logout(req, res) {
    try {
      console.log(req.user);
      console.log(req.body);

      const { refreshToken } = req.body;

      if (!req.user?.id) {
        return res.status(401).json({
          statusCode: 401,
          success: false,
          message: "Unauthorized",
        });
      }

      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      user.refreshTokens = user.refreshTokens.filter(
        (token) => token !== refreshToken,
      );

      await user.save();

      return res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Logout successful",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Server error",
      });
    }
  }
}

module.exports = new AuthController();
