
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // ADD PRODUCT
  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) =>
          item.id === product.id &&
          item.category === product.category
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id &&
          item.category === product.category
            ? {
                ...item,
                quantity: Number(item.quantity || 0) + 1,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          price: Number(product.price) || 0,
          quantity: 1,
        },
      ];
    });
  };

  // REMOVE PRODUCT
  const removeFromCart = (id, category) => {
    setCartItems((items) =>
      items.filter(
        (item) =>
          !(item.id === id && item.category === category)
      )
    );
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, category, quantity) => {
    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return;
    }

    setCartItems((items) =>
      items.map((item) =>
        item.id === id && item.category === category
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  // TOTAL ITEMS
  const cartCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // TOTAL PRICE
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
