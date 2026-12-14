import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "shopnest-cart";

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    const id = product._id || product.id;
    setCartItems(current => {
      const existing = current.find(item => String(item.id) === String(id));
      if (existing) {
        return current.map(item =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, {
        id,
        name: product.name || product.title || "Product",
        price: Number(product.price) || 0,
        image: product.image || product.thumbnail || product.images?.[0] || "",
        quantity: 1
      }];
    });
  }

  function increaseQuantity(id) {
    setCartItems(current => current.map(item =>
      String(item.id) === String(id)
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  }

  function decreaseQuantity(id) {
    setCartItems(current => current
      .map(item => String(item.id) === String(id)
        ? { ...item, quantity: item.quantity - 1 }
        : item)
      .filter(item => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCartItems(current => current.filter(item => String(item.id) !== String(id)));
  }

  function clearCart() {
    setCartItems([]);
  }

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems, itemCount, subtotal,
    addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
