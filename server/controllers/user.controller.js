import User from "../models/User.js";
import bcrypt from "bcrypt";

// REGISTER USER
export const register = async (req, res) => {
  try {
    const { fullName, email, dob, phone, password } = req.body;

    // Check if user already exists
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      fullName,
      email,
      dob,
      phone,
      password: hashedPassword,
      gender: "",
      address: "",
      image: "",
    });

    // Save user info to session immediately after register
    req.session.user = {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      image: newUser.image || "",
    };

    return res.status(201).json({
      message: "Registration successful",
      user: req.session.user,
    });
  } catch (err) {
    return res.status(500).json({ message: "Registration failed", error: err.message });
  }
};

// LOGIN USER
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    // Save session
    req.session.user = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      image: user.image || "",
    };

    return res.json({
      message: "Login successful",
      user: req.session.user,
    });
  } catch (err) {
    return res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// CHECK SESSION
export const checkSession = (req, res) => {
  if (req.session.user) {
    return res.json({ loggedIn: true, user: req.session.user });
  }
  return res.json({ loggedIn: false });
};

// LOGOUT
export const logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    return res.json({ message: "Logged out successfully" });
  });
};

// GET PROFILE
export const getProfile = async (req, res) => {
  try {
    if (!req.session.user) return res.status(401).json({ message: "Not logged in" });

    const user = await User.findById(req.session.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json(user);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch profile", error: err.message });
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    if (!req.session.user) return res.status(401).json({ message: "Not logged in" });

    const userId = req.session.user.id;
    const { fullName, email, phone, gender, dob, address } = req.body;

    const updateData = { fullName, email, phone, gender, dob, address };

    if (req.file) {
      updateData.image = "uploads/" + req.file.filename;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });

    // Update session info
    req.session.user = {
      id: updatedUser._id,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      image: updatedUser.image || "",
    };

    return res.json({ message: "Profile updated successfully!", user: req.session.user });
  } catch (err) {
    return res.status(500).json({ message: "Profile update failed", error: err.message });
  }
};

// CHANGE PASSWORD
export const changePassword = async (req, res) => {
  try {
    if (!req.session.user || !req.session.user.id) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: "Both oldPassword and newPassword are required" });
    }

    const user = await User.findById(req.session.user.id).select("+password");
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.json({ message: "Password updated successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Server error while changing password", error: err.message });
  }
};

// GET ALL USERS (ADMIN)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password");
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();
    return res.json({ message: "User deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Failed to delete user", error: err.message });
  }
};
