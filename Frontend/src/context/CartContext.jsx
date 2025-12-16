import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return ctx;
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find(
        (p) =>
          p.id === product.id &&
          p.selectedWeight === product.selectedWeight
      );

      if (exists) {
        return prev.map((p) =>
          p.id === product.id &&
          p.selectedWeight === product.selectedWeight
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id, weight) => {
    setCart((prev) =>
      prev.filter(
        (p) => !(p.id === id && p.selectedWeight === weight)
      )
    );
  };

  const total = cart.reduce(
    (sum, p) => sum + p.price * p.qty,
    0
  );

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, total }}>
      {children}
    </CartContext.Provider>
  );
}
