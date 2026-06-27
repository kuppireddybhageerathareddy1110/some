import express from 'express';
import { addToCart, removeFromCart, getCart } from '../controllers/cartController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { placeOrder, getOrdersByUser, cancelOrder } from "../controllers/orderController.js";
const cartRouter = express.Router();

// Add to cart (POST request)
cartRouter.post('/add', authMiddleware, addToCart);

// Remove from cart (POST request)
cartRouter.post('/remove', authMiddleware, removeFromCart);

// Fetch cart data (GET request)
// Using the userId from the URL to get cart data for a specific user
cartRouter.get('/get/:userId', authMiddleware, getCart);


export default cartRouter;
