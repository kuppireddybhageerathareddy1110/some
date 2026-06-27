import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";
import { toast } from "react-toastify";

const Orders = ({ url, token }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
  const res = await fetch(`${url}/api/admin/orders`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();
  console.log("Admin Orders:", data);

  if (data.success) setOrders(data.orders);
};


  const updateStatus = async (id, status) => {
    try {
      const res = await axios.put(
        `${url}/api/admin/order-status/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success("Order updated!");
        fetchOrders();
      }
    } catch {
      toast.error("Failed to update order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="admin-orders">
      <h2>All Orders</h2>

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <p><b>User:</b> {order.address?.firstName} {order.address?.lastName}</p>
          <p><b>Total:</b> ${order.totalAmount}</p>
          <p><b>Date:</b> {new Date(order.createdAt).toLocaleString()}</p>

          <select
            value={order.status}
            onChange={(e) => updateStatus(order._id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="Out for Delivery">Out for Delivery</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default Orders;
