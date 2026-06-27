import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import adminRouter from "./routes/adminRoute.js";
import 'dotenv/config.js';

const app = express();
const port = process.env.PORT || 4000;

// ✅ Proper CORS for production
app.use(cors({
  origin: [
    "https://food-del-app-9cxv.vercel.app", // Frontend
    "https://food-del-app-xi.vercel.app"   // Admin Panel
  ],
  credentials: true,
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB connect
connectDB();

// Static images
app.use("/images", express.static("uploads"));

// Routes
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("API working");
});

// Start server
app.listen(port, () => console.log(`Server started on port ${port}`));
