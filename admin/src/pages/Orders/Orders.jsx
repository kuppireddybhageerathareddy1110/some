import React, { useEffect, useState } from "react";
import "./Orders.css";
import { toast } from "react-toastify";

const Orders = ({ url, token }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await fetch(`${url}/api/admin/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    if (data.success) setOrders(data.orders);
    else toast.error("Failed to load orders");
  };

  const updateStatus = async (orderId, newStatus) => {
    const res = await fetch(`${url}/api/admin/order-status/${orderId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus }),
    });

    const data = await res.json();
    if (data.success) {
      toast.success("Order status updated");
      fetchOrders(); // Refresh UI
    } else toast.error("Update failed");
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  return (
    <div className="orders">
      <h2>All Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order, index) => (
          <div key={order._id} className="order-card">
            <h4>Order #{index + 1}</h4>
            <p><b>User:</b> {order.userId}</p>
            <p><b>Total Amount:</b> ₹{order.totalAmount}</p>
            <p><b>Status:</b> {order.status || "Pending"}</p>
            <p><b>Date:</b> {new Date(order.createdAt).toLocaleString()}</p>

            <select
              onChange={(e) => updateStatus(order._id, e.target.value)}
              defaultValue={order.status || "Pending"}
            >
              <option value="Pending">Pending</option>
              <option value="Cooking">Cooking</option>
              <option value="Out For Delivery">Out For Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
