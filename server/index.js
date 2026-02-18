import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import multer from "multer";
import connectDB from "./config/db.js";
import User from "./models/User.js";

// USER CONTROLLERS
import {
  register,
  login,
  checkSession,
  logout,
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  deleteUser,
} from "./controllers/user.controller.js";

// CONTACT
import {
  sendMessage,
  getAllMessages,
  deleteMessage,
} from "./controllers/contact.controller.js";

// ROUTES
import adminRoutes from "./routes/adminRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import subCategoryRoutes from "./routes/subCategory.routes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoute.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminOrderRoutes from "./routes/adminOrder.routes.js";

const app = express();
const PORT = 3000;

// DB CONNECT
connectDB();

// MIDDLEWARE
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// STATIC
app.use("/uploads", express.static("uploads"));

// SESSION
app.use(
  session({
    secret: "aquaflow_secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://localhost:27017/aquaflowApp",
    }),
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// MULTER
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// USER ROUTES
app.post("/register", register);
app.post("/login", login);
app.get("/check-session", checkSession);
app.post("/logout", logout);
app.post("/change-password", changePassword);
app.get("/users", getAllUsers);
app.delete("/users/:id", deleteUser);

// PROFILE
app.get("/profile", getProfile);
app.put("/profile/update", upload.single("image"), updateProfile);

// CONTACT
app.post("/contact", sendMessage);
app.get("/contact/messages", getAllMessages);
app.delete("/contact/messages/:id", deleteMessage);

// ADMIN + CATEGORIES
app.use("/auth", adminRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/subcategory", subCategoryRoutes);

// PRODUCTS
app.use("/api", productRoutes);

// CART
app.use("/cart", cartRoutes);

// CLIENT ORDERS
app.use("/api/orders", orderRoutes);       
app.use("/api/admin/orders", adminOrderRoutes);  

// CHECK SESSION USER
app.get("/api/user/me", async (req, res) => {
  try {
    if (req.session.user) return res.json(req.session.user);

    const user = await User.findOne({}, "-password").lean();
    if (!user) return res.status(404).json({ message: "No user found" });

    return res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// SERVER
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
