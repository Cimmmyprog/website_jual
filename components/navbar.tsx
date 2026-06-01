"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Collection" },
  { href: "/products", label: "New Arrivals" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { openCart, itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 lg:px-16">
        {/* Logo */}
        <Link
          href="/"
          className={`font-serif text-xl tracking-[0.15em] md:text-2xl transition-all duration-300 ${
            scrolled ? "text-white" : "text-[var(--gold)]"
          } hover:tracking-[0.2em]`}
        >
          MAISON LUXE
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-10 md:flex">          {navLinks.map((link) => {
            // Determine if link is active based on current pathname
            const isHomePage = pathname === "/";
            const isProductsPage = pathname.startsWith("/products");
            
            const isActive =
              (link.href === "/" && isHomePage) ||
              (link.href === "/products" && isProductsPage);

            return (
              <Link
                key={link.label}
                href={link.href}
                className="group relative text-[11px] uppercase tracking-[0.2em] transition-all duration-300"
              >
                <span
                  className={`${
                    scrolled
                      ? "text-white/80 group-hover:text-[var(--gold)]"
                      : "text-[var(--foreground)] group-hover:text-[var(--gold)]"
                  } transition-colors duration-300`}
                >
                  {link.label}
                </span>
                {/* Active indicator */}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[var(--gold)]" />
                )}
                {/* Hover underline */}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}

          {/* Cart Icon */}
          <button
            onClick={openCart}
            className="group relative text-[11px] uppercase tracking-[0.2em] transition-all duration-300"
            aria-label={`Open cart, ${itemCount} items`}
          >
            <span
              className={`${
                scrolled
                  ? "text-white/80 group-hover:text-[var(--gold)]"
                  : "text-[var(--foreground)] group-hover:text-[var(--gold)]"
              } transition-colors duration-300`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </span>
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--gold)] text-[8px] font-medium text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>
        </div>

        {/* Cart icon mobile + Mobile Menu */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={openCart}
            className="group relative"
            aria-label={`Open cart, ${itemCount} items`}
          >
            <span className={`${scrolled ? "text-white" : "text-[var(--foreground)]"}`}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </span>
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--gold)] text-[8px] font-medium text-white">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </button>
          <MobileMenu scrolled={scrolled} pathname={pathname} />
        </div>
      </nav>
    </header>
  );
}

function MobileMenu({
  scrolled,
  pathname,
}: {
  scrolled: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen(!open)}
        className="relative z-50 flex flex-col items-end gap-1.5 md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span
          className={`block h-[1px] w-6 transition-all duration-300 ${
            scrolled ? "bg-white" : "bg-[var(--foreground)]"
          } ${open ? "translate-y-[5px] rotate-45" : ""}`}
        />
        <span
          className={`block h-[1px] transition-all duration-300 ${
            scrolled ? "bg-white" : "bg-[var(--foreground)]"
          } ${open ? "-translate-y-[5px] -rotate-45 w-6" : "w-4"} ${
            !open && "w-5"
          }`}
        />
      </button>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => {
            const isHomePage = pathname === "/";
            const isProductsPage = pathname.startsWith("/products");
            
            const isActive =
              (link.href === "/" && isHomePage) ||
              (link.href === "/products" && isProductsPage);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative text-lg uppercase tracking-[0.3em] transition-all duration-500 ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                } ${
                  isActive
                    ? "text-[var(--gold)]"
                    : "text-white hover:text-[var(--gold)]"
                }`}
                style={{ transitionDelay: open ? `${i * 100 + 100}ms` : "0ms" }}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-2 left-1/2 h-[1px] w-4 -translate-x-1/2 bg-[var(--gold)]" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
