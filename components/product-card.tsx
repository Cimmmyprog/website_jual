"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export default function ProductCard({
  id,
  name,
  price,
  imageUrl,
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/products/${id}`}
      className="group flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[var(--border)]/20">
        {!imageError ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.05] ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[var(--border)]/10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
              Image
            </span>
          </div>
        )}

        {/* Loading shimmer */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 animate-pulse bg-[var(--border)]/20" />
        )}

        {/* Hover dark overlay */}
        <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/10" />

        {/* Quick view button on hover */}
        <div
          className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <span className="block w-full rounded-sm bg-white/90 py-3 text-center text-[10px] uppercase tracking-[0.25em] text-black backdrop-blur-sm transition-all duration-300 hover:bg-white">
            Quick View
          </span>
        </div>
      </div>

      {/* Product info */}
      <div className="relative mt-4 space-y-1.5">
        <h3 className="font-serif text-base font-medium text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--gold)]">
          {name}
        </h3>
        <p className="text-sm text-[var(--muted)] transition-all duration-300">
          {formatPrice(price)}
        </p>

        {/* Underline indicator on hover */}
        <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[var(--gold)] transition-all duration-300 group-hover:w-8" />
      </div>
    </Link>
  );
}
