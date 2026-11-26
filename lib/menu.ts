export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string; // numerals only; currency is stated once in the section header
  image: string;
};

export type Category = {
  id: string;
  name: string;
  line: string;
  cta: string;
};

export const categories: Category[] = [
  { id: "coffee", name: "Coffee", line: "Latte, made with a double espresso.", cta: "See coffee" },
  { id: "cold-drinks", name: "Cold drinks", line: "Sunrise cooler, over crushed ice.", cta: "See cold drinks" },
  { id: "pastry", name: "Pastry", line: "Strawberry croissant and berry tart.", cta: "See pastry" },
  { id: "mains", name: "Mains", line: "Creamy penne, finished with parmesan.", cta: "See mains" },
];

export const featuredItems: MenuItem[] = [
  {
    id: "latte",
    name: "Latte",
    description: "Double espresso with steamed milk and a thin layer of foam.",
    price: "145,000",
    image: "/images/latte.jpg",
  },
  {
    id: "creamy-penne",
    name: "Creamy penne",
    description: "Penne in a creamy tomato sauce, finished with parmesan.",
    price: "385,000",
    image: "/images/creamy-penne.jpg",
  },
  {
    id: "sunrise-cooler",
    name: "Sunrise cooler",
    description: "Orange, passion fruit and strawberry over crushed ice.",
    price: "175,000",
    image: "/images/sunrise-cooler.jpg",
  },
  {
    id: "strawberry-croissant",
    name: "Strawberry croissant",
    description: "Butter croissant with chocolate spread and fresh strawberries.",
    price: "195,000",
    image: "/images/strawberry-croissant.jpg",
  },
];

export const contact = {
  address: "Atlas Mall, floor 03",
  phone: "021 26 37 89 46",
  hours: "[Opening hours]",
};
