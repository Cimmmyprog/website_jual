"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/navbar";
import CartDrawer from "@/components/cart-drawer";
import Footer from "@/components/footer";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

type Step = "summary" | "shipping" | "payment" | "review";

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes: string;
}

const PAYMENT_METHODS = [
  { id: "BANK_TRANSFER", label: "Bank Transfer", description: "Transfer via bank account" },
  { id: "CREDIT_CARD", label: "Credit Card", description: "Visa, Mastercard, Amex" },
  { id: "E_WALLET", label: "E-Wallet", description: "GoPay, OVO, Dana" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart, itemCount } = useCart();
  const [step, setStep] = useState<Step>(items.length === 0 ? "summary" : "shipping");
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Indonesia",
    notes: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("BANK_TRANSFER");
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const shipping = subtotal >= 500000 ? 0 : 25000;
  const total = subtotal + shipping;

  const validateShipping = () => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Required";
    if (!form.email.trim()) newErrors.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.phone.trim()) newErrors.phone = "Required";
    if (!form.address.trim()) newErrors.address = "Required";
    if (!form.city.trim()) newErrors.city = "Required";
    if (!form.postalCode.trim()) newErrors.postalCode = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          paymentMethod,
          items: items.map((item) => ({
            productId: item.productId,
            productName: item.name,
            productPrice: item.price,
            imageUrl: item.imageUrl,
            size: item.size,
            quantity: item.quantity,
          })),
          total,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to place order");
      }

      const order = await res.json();
      clearCart();
      router.push(`/orders/confirmation?id=${order.id}`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <CartDrawer />
        <main className="pt-28">
          <div className="mx-auto max-w-2xl px-6 py-20 text-center md:px-10 lg:px-16">
            <div className="mb-6 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)]">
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
            </div>
            <h1 className="font-serif text-2xl text-[var(--foreground)]">Your bag is empty</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">Add some items to get started.</p>
            <Link
              href="/products"
              className="mt-8 inline-block border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
            >
              Explore Collection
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
        <div className="mx-auto max-w-6xl px-6 pb-20 md:px-10 lg:px-16">
          {/* Header */}
          <div className="mb-10">
            <Link
              href="/products"
              className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              ← Continue Shopping
            </Link>
            <h1 className="mt-4 font-serif text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
              Checkout
            </h1>

            {/* Steps indicator */}
            <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em]">
              {[
                { key: "shipping", label: "Shipping" },
                { key: "payment", label: "Payment" },
                { key: "review", label: "Review" },
              ].map((s, i) => {
                const isActive = step === s.key;
                const isDone =
                  (s.key === "shipping" && (step === "payment" || step === "review")) ||
                  (s.key === "payment" && step === "review");
                return (
                  <div key={s.key} className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] transition-all duration-300 ${
                        isActive
                          ? "bg-[var(--foreground)] text-[var(--background)]"
                          : isDone
                          ? "bg-[var(--gold)] text-white"
                          : "border border-[var(--border)] text-[var(--muted)]"
                      }`}
                    >
                      {isDone ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>
                    <span
                      className={`${
                        isActive || isDone ? "text-[var(--foreground)]" : "text-[var(--muted)]"
                      }`}
                    >
                      {s.label}
                    </span>
                    {i < 2 && <span className="mx-1 h-[1px] w-8 bg-[var(--border)]" />}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            {/* Main form area */}
            <div className="lg:col-span-3">
              {/* Shipping Step */}
              {step === "shipping" && (
                <div className="space-y-6">
                  <h2 className="font-serif text-xl text-[var(--foreground)]">Shipping Information</h2>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.name ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.email ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.phone ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="+62 812-3456-7890"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.phone}</p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Address *
                      </label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.address ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="Jl. Contoh No. 123"
                      />
                      {errors.address && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.address}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        City *
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.city ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="Jakarta"
                      />
                      {errors.city && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        value={form.postalCode}
                        onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        className={`mt-2 w-full border bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] ${
                          errors.postalCode ? "border-red-400" : "border-[var(--border)]"
                        }`}
                        placeholder="12345"
                      />
                      {errors.postalCode && (
                        <p className="mt-1 text-[10px] text-red-400">{errors.postalCode}</p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Country
                      </label>
                      <select
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="mt-2 w-full border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 focus:border-[var(--gold)]"
                      >
                        <option value="Indonesia">Indonesia</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Malaysia">Malaysia</option>
                        <option value="Thailand">Thailand</option>
                        <option value="Vietnam">Vietnam</option>
                        <option value="Philippines">Philippines</option>
                        <option value="Japan">Japan</option>
                        <option value="South Korea">South Korea</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Order Notes (optional)
                      </label>
                      <textarea
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        rows={3}
                        className="mt-2 w-full border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-all duration-200 placeholder:text-[var(--muted)] focus:border-[var(--gold)] resize-none"
                        placeholder="Special instructions, gift wrapping, etc."
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => {
                        if (validateShipping()) {
                          setStep("payment");
                        }
                      }}
                      className="w-full border border-[var(--foreground)] bg-[var(--foreground)] py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:opacity-90"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {/* Payment Step */}
              {step === "payment" && (
                <div className="space-y-6">
                  <h2 className="font-serif text-xl text-[var(--foreground)]">Payment Method</h2>

                  <div className="space-y-3">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`w-full border p-5 text-left transition-all duration-200 ${
                          paymentMethod === method.id
                            ? "border-[var(--foreground)] bg-[var(--foreground)]/5"
                            : "border-[var(--border)] hover:border-[var(--foreground)]"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-200 ${
                              paymentMethod === method.id
                                ? "border-[var(--foreground)]"
                                : "border-[var(--border)]"
                            }`}
                          >
                            {paymentMethod === method.id && (
                              <div className="h-3 w-3 rounded-full bg-[var(--foreground)]" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[var(--foreground)]">
                              {method.label}
                            </p>
                            <p className="text-[11px] text-[var(--muted)]">{method.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={() => setStep("shipping")}
                      className="border border-[var(--border)] px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--muted)] transition-all duration-200 hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
                    >
                      ← Back
                    </button>
                    <button
                      onClick={() => setStep("review")}
                      className="flex-1 border border-[var(--foreground)] bg-[var(--foreground)] py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:opacity-90"
                    >
                      Review Order
                    </button>
                  </div>
                </div>
              )}

              {/* Review Step */}
              {step === "review" && (
                <div className="space-y-6">
                  <h2 className="font-serif text-xl text-[var(--foreground)]">Review Your Order</h2>

                  {/* Shipping summary */}
                  <div className="border border-[var(--border)] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Shipping To
                      </span>
                      <button
                        onClick={() => setStep("shipping")}
                        className="text-[10px] text-[var(--gold)] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-[var(--foreground)]">{form.name}</p>
                    <p className="text-sm text-[var(--muted)]">
                      {form.address}, {form.city}, {form.postalCode}, {form.country}
                    </p>
                    <p className="text-sm text-[var(--muted)]">{form.email}</p>
                    <p className="text-sm text-[var(--muted)]">{form.phone}</p>
                  </div>

                  {/* Payment summary */}
                  <div className="border border-[var(--border)] p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Payment Method
                      </span>
                      <button
                        onClick={() => setStep("payment")}
                        className="text-[10px] text-[var(--gold)] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-[var(--foreground)]">
                      {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label}
                    </p>
                  </div>

                  {/* Items summary */}
                  <div className="border border-[var(--border)]">
                    <div className="border-b border-[var(--border)] px-5 py-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        Items ({itemCount})
                      </span>
                    </div>
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 border-b border-[var(--border)]/50 px-5 py-4"
                      >
                        <div className="relative h-16 w-14 flex-shrink-0 overflow-hidden bg-[var(--border)]/20">
                          {item.imageUrl ? (
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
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
                          <p className="truncate text-sm font-medium text-[var(--foreground)]">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-[var(--muted)]">
                            Size: {item.size} | Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm text-[var(--foreground)]">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Error */}
                  {submitError && (
                    <div className="rounded-sm border border-red-400/30 bg-red-400/5 p-4">
                      <p className="text-sm text-red-400">{submitError}</p>
                    </div>
                  )}

                  {/* Place order */}
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full border border-[var(--foreground)] bg-[var(--foreground)] py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="h-4 w-4 animate-spin"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      "Place Order"
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Order summary sidebar */}
            <div className="lg:col-span-2">
              <div className="sticky top-32 border border-[var(--border)] bg-[var(--foreground)]/[0.02] p-6">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  Order Summary
                </h3>

                {/* Mini items */}
                <div className="mt-5 space-y-4">
                  {items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative h-14 w-12 flex-shrink-0 overflow-hidden bg-[var(--border)]/20">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <span className="text-[8px] text-[var(--muted)]">Img</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm text-[var(--foreground)]">{item.name}</p>
                        <p className="text-[10px] text-[var(--muted)]">
                          Size: {item.size} × {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm text-[var(--foreground)]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                  {items.length > 3 && (
                    <p className="text-[10px] text-[var(--muted)]">
                      +{items.length - 3} more item{items.length - 3 > 1 ? "s" : ""}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted)]">Subtotal</span>
                    <span className="text-[var(--foreground)]">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--muted)]">Shipping</span>
                    <span className="text-[var(--foreground)]">
                      {shipping === 0 ? (
                        <span className="text-green-500">FREE</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  {subtotal < 500000 && (
                    <p className="text-[9px] text-[var(--muted)]">
                      Free shipping on orders over {formatPrice(500000)}
                    </p>
                  )}
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <span className="font-serif text-base text-[var(--foreground)]">Total</span>
                    <span className="font-serif text-xl text-[var(--foreground)]">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
