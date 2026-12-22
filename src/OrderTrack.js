import React, { useState } from "react";
import "./OrderTrack.css";

const OrderTrack = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);

  const trackOrder = (e) => {
    e.preventDefault();

    if (!orderId.trim()) {
      alert("Please enter Order ID");
      return;
    }

    // Demo tracking data
    setOrder({
      id: orderId,
      status: "Shipped",
      date: "28 December 2026",
      steps: [
        "Order Placed",
        "Order Confirmed",
        "Shipped",
        "Out for Delivery",
        "Delivered"
      ],
      currentStep: 2
    });
  };

  return (
    <div className="tracking-page">
      <h1>Track Your Order 📦</h1>
      <p>Know where your ShoppingZone order is!</p>

      <form className="tracking-form" onSubmit={trackOrder}>
        <input
          type="text"
          placeholder="Enter your Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button type="submit">Track Order</button>
      </form>

      {order && (
        <div className="tracking-card">
          <h2>Order Details</h2>

          <p><b>Order ID:</b> {order.id}</p>
          <p><b>Status:</b> {order.status}</p>
          <p><b>Expected Delivery:</b> {order.date}</p>

          <div className="tracking-steps">
            {order.steps.map((step, index) => (
              <div className="tracking-step" key={step}>
                <div className={
                  index <= order.currentStep ? "step-circle active" : "step-circle"
                }>
                  {index <= order.currentStep ? "✓" : index + 1}
                </div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTrack;