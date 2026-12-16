
import { useState } from "react";
import "./TrackOrder.css";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");

  const handleTrackOrder = (event) => {
    event.preventDefault();

    if (!orderId.trim()) {
      alert("Please enter your Order ID.");
      return;
    }

    alert("Order tracking will be available after backend connection.");
  };

  return (
    <main className="track-order-page">
      <div className="track-order-container">
        <p className="track-order-subtitle">AWAN EYE VISION</p>

        <h1>Track Your Order</h1>

        <p className="track-order-description">
          Enter your Order ID below to track your order.
        </p>

        <form onSubmit={handleTrackOrder}>
          <label htmlFor="orderId">Order ID</label>

          <input
            id="orderId"
            type="text"
            placeholder="Enter your Order ID"
            value={orderId}
            onChange={(event) => setOrderId(event.target.value)}
          />

          <button type="submit">TRACK ORDER</button>
        </form>

        <p className="track-order-note">
          Your order status will appear here once tracking is connected.
        </p>
      </div>
    </main>
  );
}

export default TrackOrder;
