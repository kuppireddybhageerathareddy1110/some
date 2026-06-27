import express from "express";
import {
  placeOrder,
  getOrdersByUser,
  cancelOrder
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.get("/user-orders", authMiddleware, getOrdersByUser);
orderRouter.delete("/cancel/:id", authMiddleware, cancelOrder); // ⭐ ADD THIS

export default orderRouter;
