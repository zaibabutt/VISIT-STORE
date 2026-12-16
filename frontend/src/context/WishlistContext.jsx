import { createContext, useContext, useState } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishlist = (product) => {
    setWishlistItems((items) => {
      const exists = items.some(
        (item) =>
          item.id === product.id &&
          item.category === product.category
      );

      if (exists) return items;

      return [...items, product];
    });
  };

  const removeFromWishlist = (id, category) => {
    setWishlistItems((items) =>
      items.filter(
        (item) =>
          !(item.id === id && item.category === category)
      )
    );
  };

  const isInWishlist = (id, category) => {
    return wishlistItems.some(
      (item) =>
        item.id === id && item.category === category
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}