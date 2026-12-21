
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">

        <Link to="/eyeglasses" className="cart-back-button">
          ← Continue Shopping
        </Link>

        <h1>My Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your Cart is Empty</h2>
            <p>You haven't added any products yet.</p>
            <Link to="/eyeglasses">Continue Shopping</Link>
          </div>
        ) : (
          <>
            <div className="cart-products">
              {cartItems.map((item) => (
                <div
                  className="cart-product"
                  key={`${item.category}-${item.id}`}
                >
                  <img
                    src={item.image || item.images?.[0]}
                    alt={item.name}
                  />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>

                    <p>
                      {item.displayCategory ||
                        item.productType ||
                        item.category}
                    </p>

                    <strong>
                      Rs. {Number(item.price || 0).toLocaleString("en-PK")}
                    </strong>

                    <div className="cart-quantity">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.category,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.category,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-cart-item"
                      onClick={() =>
                        removeFromCart(item.id, item.category)
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <div className="cart-item-total">
                    Rs. {(
                      Number(item.price || 0) * item.quantity
                    ).toLocaleString("en-PK")}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <p>
                Total Items:{" "}
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </p>

              <h3>
                Total: Rs. {cartTotal.toLocaleString("en-PK")}
              </h3>

              <Link to="/checkout" className="checkout-button">
                PROCEED TO CHECKOUT
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Cart;
