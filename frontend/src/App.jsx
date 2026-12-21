
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home.jsx";
import NewArrivalsPage from "./pages/NewArrivalsPage";
import ProductDetails from "./pages/ProductDetails";
import CategoryPage from "./pages/CategoryPage";

import Sunglasses from "./pages/sunglasses/Sunglasses.jsx";
import SunglassesDetails from "./pages/sunglasses/SunglassesDetails.jsx";

import EyeCare from "./pages/eyecare/EyeCare.jsx";
import Lenses from "./pages/lenses/Lenses.jsx";
import LensDetails from "./pages/lenses/LensDetails.jsx";
import Eyesight from "./pages/eyesight/Eyesight.jsx";
import Contact from "./pages/contact/contact.jsx";

import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import AboutUs from "./pages/AboutUs.jsx";

import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart.jsx";

import { WishlistProvider } from "./context/WishlistContext";
import Wishlist from "./pages/Wishlist.jsx";

import Account from "./pages/Account.jsx";
import Checkout from "./pages/checkout/Checkout";
import TrackOrder from "./pages/TrackOrder";
import OrderConfirmation from "./pages/OrderConfirmation";
import ResetPassword from "./pages/ResetPassword.jsx";

import { ProductProvider } from "./context/ProductContext";

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Header />

            <Routes>
              <Route path="/" element={<Home />} />

              {/* EYEGLASSES */}
              <Route path="/eyeglasses" element={<CategoryPage category="All" />} />
              <Route path="/men" element={<CategoryPage category="Men" />} />
              <Route path="/women" element={<CategoryPage category="Women" />} />
              <Route path="/kids" element={<CategoryPage category="Kids" />} />

              {/* SUNGLASSES */}
              <Route path="/sunglasses" element={<Sunglasses category="All" />} />
              <Route path="/sunglasses/men" element={<Sunglasses category="Men" />} />
              <Route path="/sunglasses/women" element={<Sunglasses category="Women" />} />
              <Route path="/sunglasses/kids" element={<Sunglasses category="Kids" />} />
              <Route path="/sunglasses/product/:id" element={<SunglassesDetails />} />

              {/* CONTACT LENSES */}
              <Route path="/lenses" element={<Lenses />} />
              <Route path="/lenses/product/:id" element={<LensDetails />} />

              {/* OTHER PAGES */}
              <Route path="/new-arrivals" element={<NewArrivalsPage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/eyecare" element={<EyeCare />} />
              <Route path="/eyesight" element={<Eyesight />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/account" element={<Account />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/track-order" element={<TrackOrder />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/reset-password" element={<ResetPassword />} />
            </Routes>

            <Footer />
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
