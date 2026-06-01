"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

const SIZES = ["XS", "S", "M", "L", "XL"];

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
}

export default function AddToCartButton({
  productId,
  name,
  price,
  imageUrl,
}: AddToCartButtonProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);
  const [showSizeWarning, setShowSizeWarning] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeWarning(true);
      return;
    }
    setShowSizeWarning(false);

    addItem({
      productId,
      name,
      price,
      imageUrl,
      size: selectedSize,
      quantity: 1,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      {/* Size */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
            Size
          </span>
          {showSizeWarning && (
            <span className="text-[9px] uppercase tracking-[0.2em] text-red-400 animate-pulse">
              Please select a size
            </span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`border px-5 py-2.5 text-[11px] uppercase tracking-[0.15em] transition-all duration-200 ${
                selectedSize === size
                  ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                  : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={added}
        className={`mt-10 w-full border py-4 text-[11px] uppercase tracking-[0.25em] transition-all duration-300 ${
          added
            ? "border-green-500 bg-green-500 text-white"
            : "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)] hover:opacity-90"
        }`}
      >
        {added ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Added to Bag
          </span>
        ) : (
          `Add to Bag — ${formatPrice(price)}`
        )}
      </button>
    </>
  );
}
