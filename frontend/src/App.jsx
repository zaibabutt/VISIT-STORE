
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home.jsx";
import NewArrivalsPage from "./pages/NewArrivalsPage";
import ProductDetails from "./pages/ProductDetails";
import CategoryPage from "./pages/CategoryPage";
import Sunglasses from "./pages/sunglasses/Sunglasses.jsx";
import SunglassesDetails from "./pages/sunglasses/SunglassesDetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* EYEGLASSES */}

        <Route
          path="/eyeglasses"
          element={<CategoryPage category="All" />}
        />

        <Route
          path="/men"
          element={<CategoryPage category="Men" />}
        />

        <Route
          path="/women"
          element={<CategoryPage category="Women" />}
        />

        <Route
          path="/kids"
          element={<CategoryPage category="Kids" />}
        />

        {/* SUNGLASSES */}

        <Route
          path="/sunglasses"
          element={<Sunglasses category="All" />}
        />

        <Route
          path="/sunglasses/men"
          element={<Sunglasses category="Men" />}
        />

        <Route
          path="/sunglasses/women"
          element={<Sunglasses category="Women" />}
        />

        <Route
          path="/sunglasses/kids"
          element={<Sunglasses category="Kids" />}
        />

        {/* OTHER PAGES */}

        <Route
          path="/new-arrivals"
          element={<NewArrivalsPage />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
           <Route
  path="/sunglasses/product/:id"
  element={<SunglassesDetails />}
/>
      </Routes>
   
    </BrowserRouter>
  );
}

export default App;
