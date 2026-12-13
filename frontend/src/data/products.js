const products = [
  // MEN - 6 GLASSES
  {
    id: 1,
    name: "BOSS",
    category: "Men",
    images: [
      "/images/eyeglasses/men/boss/BOSS1.jpeg",
      "/images/eyeglasses/men/boss/BOSS2.jpeg",
      "/images/eyeglasses/men/boss/BOSS3.jpeg",
    ],
    price: 0,
    description: "BOSS Eyeglasses",
  },
  ...[2, 3, 4, 5, 6].map((number) => ({
    id: number,
    name: `Men Glasses ${number}`,
    category: "Men",
    images: [
      `/images/eyeglasses/men/men-${number}/BOSS1.jpeg`,
      `/images/eyeglasses/men/men-${number}/BOSS2.jpeg`,
      `/images/eyeglasses/men/men-${number}/BOSS3.jpeg`,
    ],
    price: 0,
    description: "Men Eyeglasses",
  })),

  // WOMEN - 5 GLASSES
  ...[1, 2, 3, 4, 5].map((number) => ({
    id: 10 + number,
    name: `Women Glasses ${number}`,
    category: "Women",
    images: [
      `/images/eyeglasses/women/women-${number}/image-1.jpeg`,
      `/images/eyeglasses/women/women-${number}/image-2.jpeg`,
      `/images/eyeglasses/women/women-${number}/image-3.jpeg`,
    ],
    price: 0,
    description: "Women Eyeglasses",
  })),

  // KIDS - 5 GLASSES
  ...[1, 2, 3, 4, 5].map((number) => ({
    id: 20 + number,
    name: `Kids Glasses ${number}`,
    category: "Kids",
    images: [
      `/images/eyeglasses/kids/kids-${number}/image-1.jpeg`,
      `/images/eyeglasses/kids/kids-${number}/image-2.jpeg`,
      `/images/eyeglasses/kids/kids-${number}/image-3.jpeg`,
    ],
    price: 0,
    description: "Kids Eyeglasses",
  })),
];

export default products;