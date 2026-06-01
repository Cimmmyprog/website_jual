"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
        {/* Newsletter section */}
        <div className="mb-16 rounded-2xl bg-[var(--foreground)]/5 px-8 py-12 md:px-12 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
              Stay Inspired
            </span>
            <h3 className="mt-3 font-serif text-2xl tracking-tight text-[var(--foreground)] md:text-3xl">
              Join Our Atelier
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              Be the first to know about new collections, exclusive previews,
              and curated style notes.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-[var(--border)] bg-[var(--background)] px-5 py-3.5 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)]"
              />
              <button
                type="submit"
                className="border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3.5 text-[10px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="font-serif text-lg tracking-[0.15em] text-[var(--foreground)] transition-colors hover:text-[var(--gold)]"
            >
              MAISON LUXE
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              Curating timeless elegance for the discerning client since 2026.
            </p>
            {/* Social links */}
            <div className="mt-6 flex gap-5">
              {["Instagram", "Pinterest", "Facebook"].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] transition-all duration-300 hover:text-[var(--gold)]"
                >
                  {social}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: "Home", href: "/" },
                { label: "Collection", href: "/products" },
                { label: "New Arrivals", href: "/products" },
                { label: "Lookbook", href: "/products" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--foreground)] transition-all duration-300 hover:text-[var(--gold)] hover:pl-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
              Support
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: "Shipping & Returns", href: "#" },
                { label: "Size Guide", href: "#" },
                { label: "Care Instructions", href: "#" },
                { label: "FAQ", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--foreground)] transition-all duration-300 hover:text-[var(--gold)] hover:pl-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
              Contact
            </h4>
            <ul className="space-y-3.5">
              <li className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                hello@maisonluxe.com
              </li>
              <li className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                +1 (555) 123-4567
              </li>
              <li className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                New York, NY
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-[var(--border)] pt-8 md:flex-row">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            &copy; 2026 Maison Luxe. All rights reserved.
          </p>
          <div className="mt-4 flex items-center gap-6 md:mt-0">
            <p className="text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Privacy Policy
            </p>
            <p className="text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              Terms of Service
            </p>
            <p className="text-[10px] text-[var(--muted)]">
              Crafted with care
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
