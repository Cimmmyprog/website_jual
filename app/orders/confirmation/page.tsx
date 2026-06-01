"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/navbar";
import CartDrawer from "@/components/cart-drawer";
import Footer from "@/components/footer";
import { formatPrice } from "@/lib/utils";

interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productPrice: number;
  imageUrl: string;
  size: string;
  quantity: number;
}

interface Order {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  status: string;
  total: number;
  paymentMethod: string;
  notes: string;
  items: OrderItem[];
  createdAt: string;
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={
      <>
        <Navbar />
        <CartDrawer />
        <main className="pt-28">
          <div className="mx-auto max-w-2xl px-6 py-20 text-center md:px-10 lg:px-16">
            <div className="flex justify-center">
              <svg
                className="h-8 w-8 animate-spin text-[var(--gold)]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
            </div>
          </div>
        </main>
        <Footer />
      </>
    }>
      <OrderConfirmationContent />
    </Suspense>
  );
}

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setError("No order ID provided");
      setLoading(false);
      return;
    }

    fetch(`/api/orders/${orderId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Order not found");
        return res.json();
      })
      .then((data) => {
        setOrder(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [orderId]);

  if (loading) {
    return (
      <>
        <main className="pt-28">
          <div className="mx-auto max-w-2xl px-6 py-20 text-center md:px-10 lg:px-16">
            <div className="flex justify-center">
              <svg
                className="h-8 w-8 animate-spin text-[var(--gold)]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (error || !order) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="pt-28">
          <div className="mx-auto max-w-2xl px-6 py-20 text-center md:px-10 lg:px-16">
            <h1 className="font-serif text-2xl text-[var(--foreground)]">Order Not Found</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">{error || "We couldn't find this order."}</p>
            <Link
              href="/products"
              className="mt-8 inline-block border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-28">
        <div className="mx-auto max-w-3xl px-6 pb-20 md:px-10 lg:px-16">
          {/* Success header */}
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-green-500"
              >
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h1 className="font-serif text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
              Thank You, {order.name.split(" ")[0]}!
            </h1>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Your order has been placed successfully.
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[var(--gold)]">
              Order #{order.id.slice(0, 8).toUpperCase()}
            </p>
          </div>

          {/* Order details card */}
          <div className="mt-12 border border-[var(--border)]">
            {/* Status bar */}
            <div className="border-b border-[var(--border)] bg-[var(--foreground)]/[0.02] px-6 py-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  Status
                </span>
                <span className="rounded-full border border-yellow-500/30 bg-yellow-500/5 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-yellow-500">
                  {order.status === "PENDING" ? "Processing" : order.status}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="divide-y divide-[var(--border)]/50 px-6">
              <p className="py-3 text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Items ({order.items.length})
              </p>
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 py-4">
                  <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden bg-[var(--border)]/20">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.productName}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-[8px] text-[var(--muted)]">Img</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[var(--foreground)]">{item.productName}</p>
                    <p className="text-[10px] text-[var(--muted)]">
                      Size: {item.size} | Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--foreground)]">
                    {formatPrice(item.productPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-[var(--border)] px-6 py-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span className="text-[var(--foreground)]">{formatPrice(order.total)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">Shipping</span>
                  <span className="text-green-500">FREE</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="font-serif text-base text-[var(--foreground)]">Total</span>
                <span className="font-serif text-xl text-[var(--foreground)]">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>

            {/* Payment info */}
            <div className="border-t border-[var(--border)] px-6 py-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Payment Method
              </p>
              <p className="mt-2 text-sm text-[var(--foreground)]">
                {order.paymentMethod === "BANK_TRANSFER"
                  ? "Bank Transfer"
                  : order.paymentMethod === "CREDIT_CARD"
                  ? "Credit Card"
                  : "E-Wallet"}
              </p>

              {order.paymentMethod === "BANK_TRANSFER" && (
                <div className="mt-4 rounded-sm border border-[var(--border)] bg-[var(--foreground)]/[0.02] p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    Bank Transfer Details
                  </p>
                  <div className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
                    <p>Bank: BCA</p>
                    <p>Account: 123-456-7890</p>
                    <p>Name: MAISON LUXE</p>
                  </div>
                </div>
              )}
            </div>

            {/* Shipping info */}
            <div className="border-t border-[var(--border)] px-6 py-5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Shipping Address
              </p>
              <div className="mt-2 text-sm text-[var(--foreground)]">
                <p>{order.name}</p>
                <p className="text-[var(--muted)]">{order.address}</p>
                <p className="text-[var(--muted)]">
                  {order.city}, {order.postalCode}
                </p>
                <p className="text-[var(--muted)]">{order.country}</p>
                <p className="mt-1 text-[var(--muted)]">{order.email}</p>
                <p className="text-[var(--muted)]">{order.phone}</p>
              </div>
            </div>
          </div>

          {/* Email note */}
          <p className="mt-8 text-center text-[11px] text-[var(--muted)]">
            A confirmation email will be sent to{" "}
            <span className="text-[var(--foreground)]">{order.email}</span>
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/products"
              className="border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
