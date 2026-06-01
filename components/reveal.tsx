"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number; // in ms
  variant?: "up" | "down" | "scale" | "none";
  as?: "div" | "section" | "span";
}

const VARIANT_MAP = {
  up: "reveal-up",
  down: "reveal-down",
  scale: "reveal-scale",
  none: "",
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  as: Tag = "div",
}: RevealProps) {
  // Properly typed for the expected DOM elements
  const ref = useRef<HTMLElement>(null); 

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timeoutId: NodeJS.Timeout;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timeoutId = setTimeout(() => {
            el.classList.add("visible");
          }, delay);
          
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [delay]);

  const variantClass = VARIANT_MAP[variant] || "";

  return (
    <Tag ref={ref as any} className={`reveal ${variantClass} ${className}`.trim()}>
      {children}
    </Tag>
  );
}