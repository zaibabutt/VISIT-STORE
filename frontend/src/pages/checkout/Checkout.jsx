
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Checkout.css";
import { useCart } from "../../context/CartContext";

const API_URL = "https://visit-store-xzfr.vercel.app/api/orders";

function Checkout() {
  const { cartItems, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [screenshot, setScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (paymentMethod === "EasyPaisa") {
      alert(
        "EasyPaisa screenshot upload will be available after Cloudinary setup. Please select Cash on Delivery for now."
      );
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        customer,
        paymentMethod: "COD",
        items: cartItems.map((item) => ({
          id: item.id,
          quantity: Number(item.quantity || 1),
        })),
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order.");
      }

      alert(
        `Order placed successfully!\nYour Order Number: ${data.order.orderNumber}`
      );

      clearCart();
    } catch (error) {
      console.error("Order submission error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <h1>Checkout</h1>
        <p>Complete your order at Awan Eye Vision</p>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <section className="checkout-form-section">
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={customer.name}
            onChange={handleCustomerChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="03XX XXXXXXX"
            value={customer.phone}
            onChange={handleCustomerChange}
            required
          />

          <label>Complete Address</label>
          <textarea
            name="address"
            placeholder="Enter your complete delivery address"
            value={customer.address}
            onChange={handleCustomerChange}
            required
          />

          <h2>Payment Method</h2>

          <div className="payment-options">
            <button
              type="button"
              className={paymentMethod === "EasyPaisa" ? "selected" : ""}
              onClick={() => setPaymentMethod("EasyPaisa")}
            >
              <img src="/images/payments/EASYPAISA.png" alt="EasyPaisa" />
              <span>EasyPaisa</span>
            </button>

            <button
              type="button"
              className="coming-soon"
              onClick={() => alert("JazzCash Coming Soon!")}
            >
              <img src="/images/payments/JAZZCASH.png" alt="JazzCash" />
              <span>JazzCash</span>
              <small>Coming Soon</small>
            </button>

            <button
              type="button"
              className="coming-soon"
              onClick={() => alert("Visa Coming Soon!")}
            >
              <img src="/images/payments/VISA.png" alt="Visa" />
              <span>Visa</span>
              <small>Coming Soon</small>
            </button>

            <button
              type="button"
              className={paymentMethod === "COD" ? "selected" : ""}
              onClick={() => {
                setPaymentMethod("COD");
                setScreenshot(null);
              }}
            >
              <span className="cod-icon">COD</span>
              <span>Cash on Delivery</span>
            </button>
          </div>

          {paymentMethod === "EasyPaisa" && (
            <div className="easypaisa-details">
              <h3>EasyPaisa Payment</h3>
              <p>Account Holder: Muhammad Ammar Bun Yasir</p>
              <p>Account Number: 0319 0451497</p>

              <p className="payment-instruction">
                EasyPaisa screenshot submission will be enabled after
                Cloudinary setup.
              </p>
            </div>
          )}
        </section>

        <aside className="checkout-summary">
          <h2>Your Order</h2>

          {cartItems?.length > 0 ? (
            cartItems.map((item, index) => (
              <div
                className="checkout-product"
                key={`${item.id}-${index}`}
              >
                <img
                  src={item.image || item.images?.[0]}
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>
                  <p>Quantity: {item.quantity || 1}</p>
                  <strong>
                    Rs. {(
                      Number(item.price || 0) *
                      Number(item.quantity || 1)
                    ).toLocaleString("en-PK")}
                  </strong>
                </div>
              </div>
            ))
          ) : (
            <p>Your cart is empty.</p>
          )}

          <div className="checkout-total">
            <span>Total</span>
            <strong>Rs. {total.toLocaleString("en-PK")}</strong>
          </div>

          <button
            type="submit"
            className="place-order-btn"
            disabled={
              !cartItems ||
              cartItems.length === 0 ||
              loading ||
              paymentMethod === "EasyPaisa"
            }
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <Link to="/cart" className="back-to-cart">
            Back to Cart
          </Link>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
