import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    items: { type: Object, required: true },
    totalAmount: { type: Number, required: true },
    address: { type: Object, required: true },
    status: { type: String, default: "Pending" } // New
  },
  { timestamps: true }
);

const orderModel = mongoose.models.Order || mongoose.model("Order", orderSchema);
export default orderModel;
