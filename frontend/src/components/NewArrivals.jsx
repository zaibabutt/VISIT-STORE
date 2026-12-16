
import { useRef } from "react";
import "./NewArrivals.css";
import { useWishlist } from "../context/WishlistContext";

 export const products = [
  // MEN
 {
  id: 1,
  name: "BOSS",
  category: "Men",
  price: 2500,
  image: "/images/products/men/BOSS1.jpeg",
  images: [
    "/images/products/men/BOSS1.jpeg",
    "/images/products/men/BOSS2.jpeg",
    "/images/products/men/BOSS3.jpeg",
  ],
},
 {
  id: 2,
  name: "BOSS Eyeglasses",
  category: "Men",
  price: 2500,
  image: "/images/products/men/BOSS1 Eyeglasses.jpeg",
  images: [
    "/images/products/men/BOSS1 Eyeglasses.jpeg",
    "/images/products/men/BOSS2 Eyeglasses.jpeg",
    "/images/products/men/BOSS3 Eyeglasses.jpeg",
  ],
},
 {
  id: 3,
  name: "RAY-BAN",
  category: "Men",
  price: 3500,
  image: "/images/products/men/rayban1.jpeg",
  images: [
    "/images/products/men/rayban1.jpeg",
    "/images/products/men/rayban2.jpeg",
    "/images/products/men/rayban3.jpeg",
  ],
},
 {
  id: 4,
  name: "ROYAL-BROWN",
  category: "Men",
  price: 2500,
  image: "/images/products/men/royal-brown1.jpeg",
  images: [
    "/images/products/men/royal-brown1.jpeg",
    "/images/products/men/royal-brown2.jpeg",
    "/images/products/men/royal-brown3.jpeg",
  ],
},
  
{
  id: 5,
  name: "MERRELL",
  category: "Men",
  price: 1500,
  image: "/images/products/men/merrell1.jpeg",
  images: [
    "/images/products/men/merrell1.jpeg",
    "/images/products/men/merrell2.jpeg",
    "/images/products/men/merrell3.jpeg",
    "/images/products/men/merrell4.jpeg",
  ],
},
  {
  id: 6,
  name: "PRADA",
  category: "Men",
  price: 3500,
  image: "/images/products/men/prada1.jpeg",
  images: [
    "/images/products/men/prada1.jpeg",
    "/images/products/men/prada2.jpeg",
    "/images/products/men/prada3.jpeg",
  ],
},

  // WOMEN

 {
  id: 9,
  name: "MERRELL",
  category: "Women",
  price: 1500,
  image: "/images/products/women/merrell1.jpeg",
  images: [
    "/images/products/women/merrell1.jpeg",
    "/images/products/women/merrell2.jpeg",
    "/images/products/women/merrell3.jpeg",
    "/images/products/women/merrell4.jpeg",
  ],
},
 {
  id: 10,
  name: "BRANDED-LADIES GLASSES",
  category: "Women",
  price: 1500,
  image: "/images/products/women/branded1.jpeg",
  images: [
    "/images/products/women/branded1.jpeg",
    "/images/products/women/branded2.jpeg",
    "/images/products/women/branded3.jpeg",
  ],
},
{
  id: 11,
  name: "FASHION-HUNT",
  category: "Women",
  price: 1500,
  image: "/images/products/women/fashion-hunt1.jpeg",
  images: [
    "/images/products/women/fashion-hunt1.jpeg",
    "/images/products/women/fashion-hunt2.jpeg",
    "/images/products/women/fashion-hunt3.jpeg",
    "/images/products/women/fashion-hunt4.jpeg",
  ],
},
 {
  id: 12,
  name: "MODENA",
  category: "Women",
  price: 2500,
  image: "/images/products/women/modena1.jpeg",
  images: [
    "/images/products/women/modena1.jpeg",
    "/images/products/women/modena2.jpeg",
    "/images/products/women/modena3.jpeg",
  ],
},
  {
  id: 7,
  name: "TRANSEPARENT-PINK",
  category: "Women",
  price: 1500,
  image: "/images/products/women/t pink1.jpeg",
  images: [
    "/images/products/women/t pink1.jpeg",
    "/images/products/women/t pink2.jpeg",
    "/images/products/women/transeparent pink3.jpeg",
  ],
},
{
  id: 8,
  name: "ROSE",
  category: "Women",
  price: 1000,
  image: "/images/products/women/rose1.jpeg",
  images: [
    "/images/products/women/rose1.jpeg",
    "/images/products/women/rose2.jpeg",
    "/images/products/women/rose3.jpeg",
  ],
},


  // KIDS COLLECTION
  {
    id: 13,
    name: "CRYSTAL",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/crystal1.jpeg",
    images: [
      "/images/products/kids/crystal1.jpeg",
      "/images/products/kids/crystal2.jpeg",
      "/images/products/kids/crystal3.jpeg",
    ],
  },

  {
    id: 15,
    name: "ROSE",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/rose1.jpeg",
    images: [
      "/images/products/kids/rose1.jpeg",
      "/images/products/kids/rose2.jpeg",
      "/images/products/kids/rose3.jpeg",
    ],
  },
  {
    id: 16,
    name: "KIDS 2",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/kids1.jpeg",
    images: [
      "/images/products/kids/kids1.jpeg",
      "/images/products/kids/kids2.jpeg",
      "/images/products/kids/kids3.jpeg",
    ],
  },
  {
    id: 17,
    name: "CRYSTAL PINK FRAME",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/pink1.jpeg",
    images: [
      "/images/products/kids/pink1.jpeg",
      "/images/products/kids/pink2.jpeg",
      "/images/products/kids/pink3.jpeg",
    ],
  },
  {
    id: 18,
    name: "KIDS PREMIUM",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/kids-1.jpeg",
    images: [
      "/images/products/kids/kids-1.jpeg",
      "/images/products/kids/kids-2.jpeg",
      "/images/products/kids/kids-3.jpeg",
    ],
  },
   {
    id: 14,
    name: "T PINK",
    category: "Kids",
    price: 1000,
    image: "/images/products/kids/t pink1.jpeg",
    images: [
      "/images/products/kids/t pink1.jpeg",
      "/images/products/kids/t pink2.jpeg",
      "/images/products/kids/t pink3.jpeg",
    ],
  },

];

function NewArrivals() {
  const sliderRef = useRef(null);

  const moveSlider = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 300,
        behavior: "smooth",
      });
    }
  };
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

const toggleWishlist = (event, product) => {
  event.preventDefault();
  event.stopPropagation();

  const productCategory = `Eyeglasses-${product.category}`;

  if (isInWishlist(product.id, productCategory)) {
    removeFromWishlist(product.id, productCategory);
  } else {
    addToWishlist({
      ...product,
      category: productCategory,
      productType: "Eyeglasses",
      image: product.image,
      price: Number(product.price) || 0,
    });
  }
};

  return (
    <section className="new-arrivals-section">
      <div className="new-arrivals-heading">
        <div>
          <p className="new-arrivals-small-title">JUST ARRIVED</p>
          <h2>New Arrivals</h2>
          <p className="new-arrivals-subtitle">
            Fresh frames. A new favourite for every day.
          </p>
        </div>

        <a href="/new-arrivals" className="view-all-link">
          View All
        </a>
      </div>

      <div className="new-arrivals-slider-wrapper">
        <button
          className="arrival-arrow arrival-prev"
          onClick={() => moveSlider(-1)}
          aria-label="Previous products"
        >
          &#10094;
        </button>

        <div className="new-arrivals-slider" ref={sliderRef}>
          {products.map((product) => (
            <a
              href={`/product/${product.id}`}
              className="arrival-product-card"
              key={product.id}
            >
             
             <div className="arrival-image-box">
  <img
    src={product.image}
    alt={product.name}
    className="arrival-product-image"
  />

  <span className="arrival-new-label">NEW</span>

  <button
    type="button"
    className={`arrival-wishlist-btn ${
      isInWishlist(product.id, `Eyeglasses-${product.category}`)
        ? "active"
        : ""
    }`}
    onClick={(event) => toggleWishlist(event, product)}
    aria-label="Add to Wishlist"
  >
    {isInWishlist(product.id, `Eyeglasses-${product.category}`)
      ? "♥"
      : "♡"}
  </button>
</div>
              
              <div className="arrival-product-info">
                <p className="arrival-category">{product.category}</p>
                <h3>{product.name}</h3>
               <p className="arrival-price">
  Rs. {product.price?.toLocaleString("en-PK") || "Price will be added"}
</p>
              </div>
            </a>
          ))}
        </div>

        <button
          className="arrival-arrow arrival-next"
          onClick={() => moveSlider(1)}
          aria-label="Next products"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}

export default NewArrivals;
