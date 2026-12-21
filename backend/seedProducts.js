
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

// =====================================
// 1. EYEGLASSES - 18 PRODUCTS
// =====================================

const eyeglasses = [
  {
    frontendId: "eyeglasses-1",
    name: "BOSS",
    category: ["Men"],
    price: 2500,
    images: [
      "/images/products/men/BOSS1.jpeg",
      "/images/products/men/BOSS2.jpeg",
      "/images/products/men/BOSS3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-2",
    name: "BOSS Eyeglasses",
    category: ["Men"],
    price: 2500,
    images: [
      "/images/products/men/BOSS1 Eyeglasses.jpeg",
      "/images/products/men/BOSS2 Eyeglasses.jpeg",
      "/images/products/men/BOSS3 Eyeglasses.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-3",
    name: "RAY-BAN",
    category: ["Men"],
    price: 3500,
    images: [
      "/images/products/men/rayban1.jpeg",
      "/images/products/men/rayban2.jpeg",
      "/images/products/men/rayban3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-4",
    name: "ROYAL-BROWN",
    category: ["Men"],
    price: 2500,
    images: [
      "/images/products/men/royal-brown1.jpeg",
      "/images/products/men/royal-brown2.jpeg",
      "/images/products/men/royal-brown3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-5",
    name: "MERRELL",
    category: ["Men"],
    price: 1500,
    images: [
      "/images/products/men/merrell1.jpeg",
      "/images/products/men/merrell2.jpeg",
      "/images/products/men/merrell3.jpeg",
      "/images/products/men/merrell4.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-6",
    name: "PRADA",
    category: ["Men"],
    price: 3500,
    images: [
      "/images/products/men/prada1.jpeg",
      "/images/products/men/prada2.jpeg",
      "/images/products/men/prada3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-7",
    name: "TRANSEPARENT-PINK",
    category: ["Women"],
    price: 1500,
    images: [
      "/images/products/women/t pink1.jpeg",
      "/images/products/women/t pink2.jpeg",
      "/images/products/women/transeparent pink3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-8",
    name: "ROSE",
    category: ["Women"],
    price: 1000,
    images: [
      "/images/products/women/rose1.jpeg",
      "/images/products/women/rose2.jpeg",
      "/images/products/women/rose3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-9",
    name: "MERRELL",
    category: ["Women"],
    price: 1500,
    images: [
      "/images/products/women/merrell1.jpeg",
      "/images/products/women/merrell2.jpeg",
      "/images/products/women/merrell3.jpeg",
      "/images/products/women/merrell4.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-10",
    name: "BRANDED-LADIES GLASSES",
    category: ["Women"],
    price: 1500,
    images: [
      "/images/products/women/branded1.jpeg",
      "/images/products/women/branded2.jpeg",
      "/images/products/women/branded3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-11",
    name: "FASHION-HUNT",
    category: ["Women"],
    price: 1500,
    images: [
      "/images/products/women/fashion-hunt1.jpeg",
      "/images/products/women/fashion-hunt2.jpeg",
      "/images/products/women/fashion-hunt3.jpeg",
      "/images/products/women/fashion-hunt4.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-12",
    name: "MODENA",
    category: ["Women"],
    price: 2500,
    images: [
      "/images/products/women/modena1.jpeg",
      "/images/products/women/modena2.jpeg",
      "/images/products/women/modena3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-13",
    name: "CRYSTAL",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/crystal1.jpeg",
      "/images/products/kids/crystal2.jpeg",
      "/images/products/kids/crystal3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-14",
    name: "T PINK",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/t pink1.jpeg",
      "/images/products/kids/t pink2.jpeg",
      "/images/products/kids/t pink3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-15",
    name: "ROSE",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/rose1.jpeg",
      "/images/products/kids/rose2.jpeg",
      "/images/products/kids/rose3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-16",
    name: "KIDS 2",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/kids1.jpeg",
      "/images/products/kids/kids2.jpeg",
      "/images/products/kids/kids3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-17",
    name: "CRYSTAL PINK FRAME",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/pink1.jpeg",
      "/images/products/kids/pink2.jpeg",
      "/images/products/kids/pink3.jpeg",
    ],
  },
  {
    frontendId: "eyeglasses-18",
    name: "KIDS PREMIUM",
    category: ["Kids"],
    price: 1000,
    images: [
      "/images/products/kids/kids-1.jpeg",
      "/images/products/kids/kids-2.jpeg",
      "/images/products/kids/kids-3.jpeg",
    ],
  },
];

// =====================================
// 2. SUNGLASSES - 15 PRODUCTS
// =====================================

const sunglassesData = {
  men: [
    {
      id: 1,
      name: "Silver Storm",
      price: 3500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/men/men-1-${n}.jpeg`
      ),
    },
    {
      id: 2,
      name: "Black Smoke",
      price: 1000,
      images: [1, 2, 3].map(
        (n) => `/images/sunglasses/men/men-2-${n}.jpeg`
      ),
    },
    {
      id: 3,
      name: "Night Falcon",
      price: 4500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/men/men-3-${n}.jpeg`
      ),
    },
    {
      id: 4,
      name: "Steal Shadow",
      price: 2500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/men/men-4-${n}.jpeg`
      ),
    },
    {
      id: 5,
      name: "Forest Shadow",
      price: 2500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/men/men-5-${n}.jpeg`
      ),
    },
    {
      id: 17,
      name: "Black Velvet",
      price: 2500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/men/men-6-${n}.jpeg`
      ),
    },
  ],

  women: [
    {
      id: 6,
      name: "Golden Fade",
      price: 2500,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/women/women-1-${n}.jpeg`
      ),
    },
    {
      id: 7,
      name: "Royal Charm",
      price: 1800,
      images: [1, 2, 3].map(
        (n) => `/images/sunglasses/women/women-2-${n}.jpeg`
      ),
    },
    {
      id: 8,
      name: "Moon Glow",
      price: 2000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/women/women-3-${n}.jpeg`
      ),
    },
    {
      id: 9,
      name: "Honey Glow",
      price: 2000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/women/women-4-${n}.jpeg`
      ),
    },
    {
      id: 10,
      name: "Caramel Queen",
      price: 2000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/women/women-5-${n}.jpeg`
      ),
    },
  ],

  kids: [
    {
      id: 11,
      name: "Sunset Blaze",
      price: 1000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/kids/kids-1-${n}.jpeg`
      ),
    },
    {
      id: 12,
      name: "Midnight Edge",
      price: 1000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/kids/kids-2-${n}.jpeg`
      ),
    },
    {
      id: 13,
      name: "Crystal Emerald",
      price: 1000,
      images: [1, 2, 3, 4].map(
        (n) => `/images/sunglasses/kids/kids-3-${n}.jpeg`
      ),
    },
    {
      id: 14,
      name: "Black Smoke",
      price: 1000,
      images: [1, 2, 3].map(
        (n) => `/images/sunglasses/kids/kids-4-${n}.jpeg`
      ),
    },
  ],
};

const sunglasses = Object.entries(sunglassesData).flatMap(
  ([category, items]) =>
    items.map((item) => ({
      frontendId: `sunglasses-${category}-${item.id}`,
      name: item.name,
      productType: "Sunglasses",
      category: [category.charAt(0).toUpperCase() + category.slice(1)],
      price: item.price,
      image: item.images[0],
      images: item.images,
    }))
);

// =====================================
// 3. CONTACT LENSES - 4 PRODUCTS
// =====================================

const lensesData = [
  {
    id: 1,
    name: "Hazel Brown Contact Lens",
    color: "Hazel Brown",
    price: 2800,
    image: "/images/lenses/hazel1.jpeg",
    images: [
      "/images/lenses/hazel1.jpeg",
      "/images/lenses/hazel2.jpeg",
      "/images/lenses/hazel3.jpeg",
    ],
    kit: "Free Lens Care Kit Included",
  },
  {
    id: 2,
    name: "Blue Contact Lens",
    color: "Blue",
    price: 2800,
    image: "/images/lenses/blue1.jpeg",
    images: [
      "/images/lenses/blue1.jpeg",
      "/images/lenses/blue2.jpeg",
      "/images/lenses/blue3.jpeg",
    ],
    kit: "Free Lens Care Kit Included",
  },
  {
    id: 3,
    name: "Green Contact Lens",
    color: "Green",
    price: 2800,
    image: "/images/lenses/green1.jpeg",
    images: [
      "/images/lenses/green1.jpeg",
      "/images/lenses/green2.jpeg",
      "/images/lenses/green3.jpeg",
    ],
    kit: "Free Lens Care Kit Included",
  },
  {
    id: 4,
    name: "Grey Contact Lens",
    color: "Grey",
    price: 2800,
    image: "/images/lenses/grey1.jpeg",
    images: [
      "/images/lenses/grey1.jpeg",
      "/images/lenses/grey2.jpeg",
      "/images/lenses/grey3.jpeg",
    ],
    kit: "Free Lens Care Kit Included",
  },
];

const lenses = lensesData.map((item) => ({
  frontendId: `lenses-${item.id}`,
  name: item.name,
  productType: "Contact Lenses",
  category: ["Contact Lenses"],
  color: item.color,
  kit: item.kit,
  price: item.price,
  image: item.image,
  images: item.images,
}));

// =====================================
// 4. EYE CARE - 1 PRODUCT
// =====================================

const eyeCare = [
  {
    frontendId: "eyecare-1",
    name: "SOLITE – Eye Care Solution",
    productType: "Eye Care",
    category: ["Eye Care"],
    brand: "Solite",
    price: 400,
    image: "/images/eyecare/solite-bottle.png",
    images: ["/images/eyecare/solite-bottle.png"],
    description: "Everyday care for clean and comfortable lenses.",
  },
];

// =====================================
// 5. COMBINE ALL PRODUCTS
// =====================================

const allProducts = [
  ...eyeglasses.map((item) => ({
    ...item,
    productType: "Eyeglasses",
    image: item.images[0],
  })),
  ...sunglasses,
  ...lenses,
  ...eyeCare,
];

// =====================================
// 6. SAVE PRODUCTS TO MONGODB
// =====================================

const seedProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from backend .env file.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    const operations = allProducts.map((product) => ({
      updateOne: {
        filter: { frontendId: product.frontendId },
        update: { $set: product },
        upsert: true,
      },
    }));

    const result = await Product.bulkWrite(operations);

    console.log("--------------------------------");
    console.log("Products import completed!");
    console.log("Products in this script:", allProducts.length);
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);
    console.log("--------------------------------");

  } catch (error) {
    console.error("Product import failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
