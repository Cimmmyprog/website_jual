"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden bg-[var(--hero-bg)]">
      {/* Left Text */}
      <div className="absolute left-[8%] top-1/2 z-20 -translate-y-1/2">
        <div
          className={`transition-all duration-1000 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="font-serif text-[clamp(3.5rem,9vw,10rem)] leading-[0.9] tracking-tight text-[var(--foreground)]">
            Timeless
            <br />
            Elegance
            <br />
            <span className="text-[var(--muted)]">
              Redefined
            </span>
          </h1>

          <p className="mt-10 max-w-sm text-sm leading-relaxed text-[var(--muted)] dark:text-white">
            Discover our curated collection of luxury fashion
            designed for modern elegance.
          </p>

          <div className="mt-10 flex flex-wrap gap-6">
            <Link
              href="/products"
              className="group relative border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-4 text-[11px] uppercase tracking-[0.25em] text-[var(--background)] transition-all duration-300 hover:bg-transparent hover:text-[var(--foreground)] dark:hover:text-black"
            >
              Explore Collection
              <span className="absolute inset-0 scale-x-0 bg-[var(--foreground)] transition-transform duration-300 group-hover:scale-x-100 -z-10" />
            </Link>

            <Link
              href="/products"
              className="group relative text-[11px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
            >
              View Lookbook
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[var(--foreground)] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Model */}
      <div className="absolute right-0 top-0 h-full w-[55%] max-md:w-full max-md:opacity-40">
        <Image
          src="/images/Hero.jpg"
          alt="Luxury Fashion Model"
          fill
          priority
          sizes="55vw"
          className="object-cover"
        />
        {/* Gradient overlay for mobile */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[var(--hero-bg)] max-md:bg-gradient-to-r max-md:from-transparent max-md:to-[var(--hero-bg)]" />
      </div>

      {/* Large Background Text */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 select-none">
        <h2 className="font-serif text-[12vw] leading-none text-[var(--foreground)]/5">
          LUXURY
        </h2>
      </div>

      {/* Vertical Label */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 rotate-90 max-md:hidden">
        <span className="text-[10px] uppercase tracking-[0.5em] text-[var(--muted)]/50">
          EST 2026
        </span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 max-md:hidden">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[8px] uppercase tracking-[0.3em] text-[var(--muted)]/40">
            Scroll
          </span>
          <div className="h-8 w-[1px] bg-[var(--muted)]/20 overflow-hidden">
            <div className="h-1/2 w-full bg-[var(--gold)]/40 animate-[slide-down_2s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-down {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
}
