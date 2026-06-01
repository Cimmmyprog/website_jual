"use client";

import { useEffect, useState } from "react";
import FirstLoad from "./Firstload";
import { CartProvider } from "@/lib/cart-context";

export default function Load({ children }: { children: React.ReactNode }) {
  const [showload, setShowload] = useState(false);

  useEffect(() => {
    const hasvisitor = sessionStorage.getItem("visited");
    if (!hasvisitor) {
      setShowload(true);
      sessionStorage.setItem("visited", "true");

      const timer = setTimeout(() => {
        setShowload(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <CartProvider>
      <FirstLoad show={showload} />
      {children}
    </CartProvider>
  );
}