const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ---------------- REGISTER ----------------
exports.register = async (req, res) => {
  try {
    console.log("REGISTER BODY:", req.body);

    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: "kitchen",
    });

    console.log("USER CREATED:", user);

    res.status(201).json({ user });

  } catch (err) {
    console.log("REGISTER ERROR:", err);   // 🔥 THIS IS IMPORTANT
    res.status(500).json({
      message: err.message,
    });
  }
};


// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // generate token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ---------------- LOGOUT ----------------
// (JWT logout is handled on frontend, but we keep endpoint for structure)
exports.logout = async (req, res) => {
  try {
    // In JWT (stateless auth), logout = client deletes token
    // Optional future: token blacklist system

    res.json({
      message: "Logged out successfully. Please remove token from client.",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};