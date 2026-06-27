import React, { useState, useEffect } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ url, token }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const res = await axios.get(`${url}/api/food/list`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setList(res.data.data);
      } else {
        toast.error("Failed to fetch items");
      }
    } catch (err) {
      toast.error("Server error fetching list");
    }
  };

  const removeFood = async (foodId) => {
    if (!window.confirm("Do you want to delete this item?")) return;

    try {
      const res = await axios.post(
        `${url}/api/food/remove`,
        { id: foodId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        toast.success("Food item removed");
        fetchList();
      } else {
        toast.error("Failed to delete");
      }
    } catch (err) {
      toast.error("Server error");
    }
  };

  useEffect(() => {
    if (token) fetchList();
  }, [token]);

  return (
    <div className="list-container">
      <h3>All Food Items</h3>

      <div className="list-table">
        <div className="list-table-header">
          <span>Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span>Action</span>
        </div>

        {list.length === 0 ? (
          <p>No food items found</p>
        ) : (
          list.map((item) => (
            <div key={item._id} className="list-row">
              <img
                src={
                  item.image.includes("http")
                    ? item.image
                    : `${url}/images/${item.image}`
                }
                alt={item.name}
              />
              <span>{item.name}</span>
              <span>{item.category}</span>
              <span>₹{item.price}</span>
              <span className="delete-btn" onClick={() => removeFood(item._id)}>
                ❌
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default List;
