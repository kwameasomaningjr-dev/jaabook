"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  addToCart,
  clearCartStorage,
  getCart,
  getCartTotal,
  removeFromCart,
  updateFormat,
  updateQuantity,
} from "@/lib/cart";
import type { Book, CartItem } from "@/types/book";

export interface CartContextType {
  cart: CartItem[];
  addItem: (book: Book, quantity?: number, selectedFormat?: "physical" | "digital") => void;
  removeItem: (bookId: string, selectedFormat?: "physical" | "digital") => void;
  updateItemQuantity: (bookId: string, quantity: number, selectedFormat?: "physical" | "digital") => void;
  updateItemFormat: (
    bookId: string,
    oldFormat: "physical" | "digital" | undefined,
    newFormat: "physical" | "digital"
  ) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setCart(getCart());
    const handleCartUpdate = () => {
      setCart(getCart());
    };
    window.addEventListener("cart-update", handleCartUpdate);
    return () => window.removeEventListener("cart-update", handleCartUpdate);
  }, []);

  const addItem = (book: Book, quantity = 1, selectedFormat?: "physical" | "digital") => {
    const newCart = addToCart(book, quantity, selectedFormat);
    setCart(newCart);
  };

  const removeItem = (bookId: string, selectedFormat?: "physical" | "digital") => {
    const newCart = removeFromCart(bookId, selectedFormat);
    setCart(newCart);
  };

  const updateItemQuantity = (
    bookId: string,
    quantity: number,
    selectedFormat?: "physical" | "digital"
  ) => {
    const newCart = updateQuantity(bookId, quantity, selectedFormat);
    setCart(newCart);
  };

  const updateItemFormat = (
    bookId: string,
    oldFormat: "physical" | "digital" | undefined,
    newFormat: "physical" | "digital"
  ) => {
    const newCart = updateFormat(bookId, oldFormat, newFormat);
    setCart(newCart);
  };

  const clearCart = () => {
    clearCartStorage();
    setCart([]);
  };

  const total = getCartTotal(cart);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateItemQuantity,
        updateItemFormat,
        clearCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
