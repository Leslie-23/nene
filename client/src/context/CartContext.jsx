import React, { useMemo, useState } from "react";
import { parsePrice } from "../utils/products";
import { CartContext } from "./cart-context";

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const addItem = (product, options = {}) => {
    setItems((current) => {
      const key = `${product.id}-${options.color || "default"}-${options.length || "default"}`;
      const existing = current.find((item) => item.key === key);

      if (existing) {
        return current.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(product.stock, item.quantity + (options.quantity || 1)) }
            : item
        );
      }

      return [
        ...current,
        {
          key,
          id: product.id,
          name: product.name,
          price: parsePrice(product.price),
          quantity: options.quantity || 1,
          image: product.image,
          imagePosition: product.imagePosition,
          color: options.color || product.colors?.[0] || "Default",
          length: options.length || product.length || "",
          stock: product.stock,
        },
      ];
    });
  };

  const updateQuantity = (key, quantity) => {
    setItems((current) =>
      current.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.max(1, Math.min(item.stock, quantity)) }
          : item
      )
    );
  };

  const removeItem = (key) => {
    setItems((current) => current.filter((item) => item.key !== key));
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(
    () => ({ items, itemCount, subtotal, addItem, updateQuantity, removeItem }),
    [items, itemCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
