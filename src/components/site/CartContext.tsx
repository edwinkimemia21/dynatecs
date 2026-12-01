"use client";

import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { getPrice } from "@/lib/ppePricing";

export type CartItem = { slug: string; qty: number };

type CartContextType = {
  cart: CartItem[];
  wishlist: Set<string>;
  addToCart: (slug: string, qty?: number) => void;
  updateQty: (slug: string, delta: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  cartCount: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem("dynatec_cart");
      if (c) setCart(JSON.parse(c));
      const w = localStorage.getItem("dynatec_wishlist");
      if (w) setWishlist(new Set(JSON.parse(w)));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem("dynatec_cart", JSON.stringify(cart)); } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem("dynatec_wishlist", JSON.stringify([...wishlist])); } catch {}
  }, [wishlist, hydrated]);

  // sync across tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "dynatec_cart" && e.newValue) {
        try { setCart(JSON.parse(e.newValue)); } catch {}
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const cartCount = useMemo(() => cart.reduce((a, c) => a + c.qty, 0), [cart]);

  const addToCart = (slug: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.slug === slug);
      if (existing) return prev.map((x) => (x.slug === slug ? { ...x, qty: x.qty + qty } : x));
      return [...prev, { slug, qty }];
    });
  };
  const updateQty = (slug: string, delta: number) => {
    setCart((prev) => prev.map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, x.qty + delta) } : x)).filter((x) => x.qty > 0));
  };
  const setQty = (slug: string, qty: number) => {
    if (qty <= 0) setCart((prev) => prev.filter((x) => x.slug !== slug));
    else setCart((prev) => prev.map((x) => (x.slug === slug ? { ...x, qty } : x)));
  };
  const removeFromCart = (slug: string) => setCart((prev) => prev.filter((x) => x.slug !== slug));
  const clearCart = () => setCart([]);
  const toggleWishlist = (slug: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <CartContext.Provider value={{ cart, wishlist, addToCart, updateQty, setQty, removeFromCart, clearCart, toggleWishlist, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) return { cart: [] as CartItem[], wishlist: new Set<string>(), addToCart: () => {}, updateQty: () => {}, setQty: () => {}, removeFromCart: () => {}, clearCart: () => {}, toggleWishlist: () => {}, cartCount: 0 };
  return ctx;
}
