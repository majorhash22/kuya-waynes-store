export const categories = [
  "All",
  "Breads & Cakes",
  "Candies",
  "Canned/Bottled Fish",
  "Canned Meat",
  "Canned/Bottled Fruits",
  "Canned Milk/Powder Milk",
  "Canned Vegetables",
  "Chocolates",
  "Chicharon",
  "Chips",
  "Coffee and Tea",
  "Cupcakes",
  "Dried Fish",
  "Eggs",
  "Pinoy Style Meats",
  "Frozen Buns/Pastries",
  "Frozen Fish",
  "Frozen Fruits and Vegetables",
  "Fresh Fruits and Vegetables",
  "Frozen Meats",
  "Frozen Seafood",
  "Goldilocks",
  "Houseware",
  "Ice Cream",
  "Mixes",
  "Noodles",
  "Peanuts",
  "Personal Care",
  "Powdered Juices/Milk",
  "Sauces/Seasoning & Spices",
  "Spreads/Dressing",
  "Rice",
  "Value Pack"
] as const;

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  atlasPosition: string;
  note?: string;
};

export const products: Product[] = [
  {
    id: "saloyot",
    name: "Saloyot (Jute Leaves)",
    price: 3.99,
    category: "Fresh Fruits and Vegetables",
    atlasPosition: "0% 0%"
  },
  {
    id: "pan-de-sal",
    name: "Analicious Bakery Pan de Sal",
    price: 4.99,
    category: "Breads & Cakes",
    atlasPosition: "50% 0%"
  },
  {
    id: "mang-ramon",
    name: "Mang Ramon Chicharon Baliwag 85g",
    price: 3.29,
    category: "Chicharon",
    atlasPosition: "100% 0%"
  },
  {
    id: "fish-crackers",
    name: "Bulacan Fish Crackers Spicy 100g",
    price: 1.49,
    category: "Chips",
    atlasPosition: "0% 100%"
  },
  {
    id: "ube-ice-cream",
    name: "Sorbetero Ice Cream Ube 1.5L",
    price: 12.09,
    category: "Ice Cream",
    atlasPosition: "50% 100%"
  },
  {
    id: "party-chicharon",
    name: "Mang Pedro's Chicharon Party Pack 170g",
    price: 4.59,
    category: "Chicharon",
    atlasPosition: "100% 100%"
  }
];

export const arrivals = [
  {
    id: "ube-spanish-bread",
    name: "Ube Spanish Bread",
    description: "A bakery favourite with rich ube colour and a soft, tender crumb.",
    date: "Reference arrival",
    atlasPosition: "50% 100%"
  },
  {
    id: "fresh-mangoes",
    name: "Fresh Mangoes",
    description: "The tropical fruit customers mention again and again.",
    date: "Seasonal availability",
    image: "/images/hero-market.png"
  },
  {
    id: "pandesal",
    name: "Pandesal",
    description: "Soft Filipino bread rolls, perfect for breakfast or merienda.",
    date: "Bakery favourite",
    atlasPosition: "50% 0%"
  },
  {
    id: "chicharon",
    name: "Chicharon",
    description: "Multiple brands and flavours for every crunchy craving.",
    date: "Customer favourite",
    atlasPosition: "100% 0%"
  }
];

export const services = [
  {
    id: "cargo",
    title: "Balikbayan box shipping",
    description: "Forex Cargo service with free pickup in Regina.",
    cta: "Call for pickup",
    href: "tel:+13063523351",
    atlasPosition: "0% 50%"
  },
  {
    id: "money",
    title: "Money transfer and bill payment",
    description: "Western Union and Vigo services are available in store.",
    cta: "Visit us",
    href: "/locations",
    atlasPosition: "33.333% 50%"
  },
  {
    id: "tax",
    title: "Income tax filing assistance",
    description: "Ask our team about tax filing help, including CRA-related issues.",
    cta: "Ask about tax help",
    href: "/contact?topic=tax",
    atlasPosition: "66.667% 50%"
  },
  {
    id: "travel",
    title: "Travel agency services",
    description: "Plan your next trip through our West Alexander Travel branch location.",
    cta: "Call to book",
    href: "tel:+13063523351",
    atlasPosition: "100% 50%"
  }
];
