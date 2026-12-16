
import { Link, useLocation } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <main className="order-confirmation-page">
      <div className="order-confirmation-card">
        <div className="order-success-icon">✓</div>

        <p className="confirmation-brand">AWAN EYE VISION</p>

        <h1>Thank You for Your Order!</h1>

        <p className="confirmation-message">
          Your order has been successfully placed.
          We appreciate your shopping with us.
        </p>

        <div className="confirmation-order-id">
          <span>YOUR ORDER ID</span>
          <strong>{orderId || "Will be generated after order placement"}</strong>
        </div>

        <p className="confirmation-note">
          You can use your Order ID to track your order.
        </p>

        <Link to="/track-order" className="confirmation-track-btn">
          TRACK YOUR ORDER
        </Link>

        <Link to="/" className="confirmation-home-link">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;
