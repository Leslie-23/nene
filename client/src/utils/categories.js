import { products } from "./products";
import { storeImages } from "./images";

export const categoryLinks = [
  {
    id: "wigs",
    name: "Human Hair Wigs",
    href: "/wigs",
    image: storeImages.catalogProducts,
    imagePosition: "100% 0%",
  },
  {
    id: "hair-care",
    name: "Hair Care",
    href: "/hair-care",
    image: storeImages.catalogProducts,
    imagePosition: "100% 100%",
  },
  {
    id: "accessories",
    name: "Accessories",
    href: "/shop?category=accessories",
    image: storeImages.catalogAccessories,
    imagePosition: "0% 0%",
  },
  {
    id: "bundles",
    name: "Bundles",
    href: "/shop?category=bundles",
    image: storeImages.catalogProducts,
    imagePosition: "0% 100%",
  },
];

export const getCategoryCount = (categoryId) =>
  products.filter((product) => product.category === categoryId).length;
