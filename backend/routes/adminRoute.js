import express from "express";
import jwt from "jsonwebtoken";
import adminModel from "../models/adminModel.js";
import bcrypt from "bcrypt";
import authAdmin from "../middleware/authAdmin.js";
import { getAllOrders, updateOrderStatus } from "../controllers/adminOrderController.js";

const adminRouter = express.Router();

// ⭐ Admin Register (use only once to create admin)
adminRouter.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const exists = await adminModel.findOne({ email });
    if (exists) return res.json({ success: false, message: "Admin already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await adminModel.create({ email, password: hashedPassword });

    res.json({ success: true, message: "Admin created successfully!" });
  } catch (error) {
    res.json({ success: false, message: "Registration failed" });
  }
});

// ⭐ Admin Login
adminRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email });
    if (!admin) return res.json({ success: false, message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.json({ success: false, message: "Invalid password" });

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: "Login failed" });
  }
});
adminRouter.post("/create-admin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const exists = await adminModel.findOne({ email });
    if (exists) return res.json({ success: false, message: "Admin already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = new adminModel({
      email,
      password: hashedPassword,
    });

    await newAdmin.save();

    res.json({ success: true, message: "Admin Created Successfully!" });
  } catch (error) {
    res.json({ success: false, message: "Error Creating Admin" });
  }
});

// ⭐ Verify Admin Token
adminRouter.get("/verify", authAdmin, (req, res) => {
  res.json({ success: true, message: "Admin verified" });
});

// ⭐ Admin: Get all orders
adminRouter.get("/orders", authAdmin, getAllOrders);

// ⭐ Admin: Update order status
adminRouter.put("/order-status/:id", authAdmin, updateOrderStatus);

export default adminRouter;
