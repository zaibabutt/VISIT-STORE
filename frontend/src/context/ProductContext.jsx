
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ProductContext = createContext(null);

const API_URL = "https://visit-store-xzfr.vercel.app/api/products";

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid products data received.");
        }

        const normalizedProducts = data.map((product) => ({
          ...product,

          id: product.frontendId || product._id,

          category: Array.isArray(product.category)
            ? product.category[0] || ""
            : product.category || "",

          image:
            product.image ||
            product.images?.[0] ||
            "",

          images:
            product.images?.length > 0
              ? product.images
              : product.image
              ? [product.image]
              : [],

          price: Number(product.price) || 0,
        }));

        setProducts(normalizedProducts);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Products fetch error:", err);
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useProducts must be used inside ProductProvider."
    );
  }

  return context;
}
