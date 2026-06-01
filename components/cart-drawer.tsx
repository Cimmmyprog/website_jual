"use client";

import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    itemCount,
  } = useCart();

  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-500"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-[70] h-full w-full max-w-lg bg-[var(--background)] shadow-2xl transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
            <div>
              <h2 className="font-serif text-xl tracking-tight text-[var(--foreground)]">
                Shopping Bag
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
            </div>
            <button
              onClick={closeCart}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-200 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              aria-label="Close cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[var(--muted)]"
                  >
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 01-8 0" />
                  </svg>
                </div>
                <p className="font-serif text-lg text-[var(--muted)]">
                  Your bag is empty
                </p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Discover our curated collection.
                </p>
                <Link
                  href="/products"
                  onClick={closeCart}
                  className="mt-8 border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 px-6 py-5 transition-colors duration-200 hover:bg-[var(--foreground)]/[0.02]"
                  >
                    {/* Product image */}
                    <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden bg-[var(--border)]/20">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--muted)]">
                            No Image
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Item details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <Link
                              href={`/products/${item.productId}`}
                              onClick={closeCart}
                              className="font-serif text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--gold)]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-[10px] uppercase tracking-[0.15em] text-[var(--muted)]">
                              Size: {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.size)}
                            className="ml-2 text-[var(--muted)] transition-colors hover:text-red-400"
                            aria-label={`Remove ${item.name}`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] text-[var(--muted)]">
                            Qty
                          </span>
                          <div className="flex items-center border border-[var(--border)]">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                              className="flex h-7 w-7 items-center justify-center text-[11px] transition-colors hover:bg-[var(--border)]/50"
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <span className="flex h-7 w-8 items-center justify-center text-[11px] text-[var(--foreground)]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                              className="flex h-7 w-7 items-center justify-center text-[11px] transition-colors hover:bg-[var(--border)]/50"
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-medium text-[var(--foreground)]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with totals */}
          {items.length > 0 && (
            <div className="border-t border-[var(--border)] px-6 py-6">
              {/* Subtotal */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  Subtotal
                </span>
                <span className="font-serif text-lg text-[var(--foreground)]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              {/* Shipping note */}
              <p className="mt-2 text-[10px] leading-relaxed text-[var(--muted)]">
                Shipping & taxes calculated at checkout
              </p>

              {/* Checkout button */}
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-5 flex w-full items-center justify-center gap-2 border border-[var(--foreground)] bg-[var(--foreground)] py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
              >
                Checkout
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>

              {/* Continue shopping */}
              <button
                onClick={closeCart}
                className="mt-3 w-full py-3 text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
