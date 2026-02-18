import Admin from "../models/AdminModel.js";
import bcrypt from "bcryptjs";


export const registerAdmin = async (req, res) => {
  try {
    const {name,email,password } = req.body;

    let exists = await Admin.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already registered!" });
    }

    const hash = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      name,
      email,
      password: hash,
    });

    res.json({ message: "Admin Registered", user: admin });
  } catch (err) {
    res.json({ message: "Error", error: err.message });
  }
};


export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.json({ message: "Invalid Email" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match)
      return res.status(400).json({ message: "Invalid Password" });

    req.session.adminId = admin._id; 

    res.json({
      message: "Login Successful",
      user: admin,
      sessionId: req.sessionID,
    });
  } catch (err) {
    res.json({ message: "Error", error: err.message });
  }
};


export const checkSession = (req, res) => {
  if (req.session.adminId) {
    return res.json({ loggedIn: true });
  }
  res.json({ loggedIn: false });
};


export const logoutAdmin = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged Out" });
  });
};
