import orderModel from "../models/orderModel.js";

const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount, userData } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.json({ success: false, message: "User not authorized" });
    }

    const newOrder = new orderModel({
      userId,
      items,
      totalAmount,
      address: userData,
    });

    await newOrder.save();

    res.json({ success: true, message: "Order placed successfully!" });
  } catch (err) {
    console.log("ORDER ERROR:", err);
    res.json({ success: false, message: "Order failed!" });
  }
};


const getOrdersByUser = async (req, res) => {
  try {
    console.log("▶ USER ID FROM TOKEN:", req.userId); // Debugging message

    const orders = await orderModel
      .find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Could not fetch orders" });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.userId;

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    // 🔥 Convert ObjectId → string for comparison
    if (String(order.userId) !== String(userId)) {
      return res.json({
        success: false,
        message: "Not authorized to cancel this order",
      });
    }

    await orderModel.findByIdAndDelete(orderId);

    return res.json({
      success: true,
      message: "Order cancelled successfully!",
    });
  } catch (err) {
    console.log("CANCEL ERROR:", err);
    return res.json({
      success: false,
      message: "Order cancellation failed",
    });
  }
};

export { placeOrder, getOrdersByUser, cancelOrder };

