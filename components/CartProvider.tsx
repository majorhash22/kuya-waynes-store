"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/store";

export type CartLine = Product & { quantity: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (value: boolean) => void;
  add: (product: Product) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("kuya-waynes-cart-v1");
    if (saved) {
      try {
        setLines(JSON.parse(saved) as CartLine[]);
      } catch {
        window.localStorage.removeItem("kuya-waynes-cart-v1");
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("kuya-waynes-cart-v1", JSON.stringify(lines));
  }, [lines]);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    return {
      lines,
      count,
      total,
      open,
      setOpen,
      add(product) {
        setLines((current) => {
          const found = current.find((line) => line.id === product.id);
          return found
            ? current.map((line) =>
                line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line
              )
            : [...current, { ...product, quantity: 1 }];
        });
        setOpen(true);
      },
      decrement(id) {
        setLines((current) =>
          current
            .map((line) => line.id === id ? { ...line, quantity: line.quantity - 1 } : line)
            .filter((line) => line.quantity > 0)
        );
      },
      remove(id) {
        setLines((current) => current.filter((line) => line.id !== id));
      },
      clear() {
        setLines([]);
      }
    };
  }, [lines, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
