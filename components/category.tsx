"use client";

import Image from "next/image"; 
import Reveal from "./reveal";

const categories = [
  { name: "Evening Wear", image: "/Cetagory/evening-day.jpg" },
  { name: "Day Wear", image: "/Cetagory/work-day.jpg" },
  { name: "Accessories", image: "/Cetagory/as.jpg" },
  { name: "Footwear", image: "/Cetagory/footwear.jpg" },
];

export default function Category() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <div className="mb-10 md:mb-14">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
            Collections
          </span>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-[var(--foreground)] md:text-4xl lg:text-5xl">
            Browse by Category
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category, index) => (
            <Reveal
              key={category.name}
              delay={index * 10}
              className="group relative w-full overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--border)]/20">
                
                <Image
                  src={category.image}
                  alt={category.name}
                  fill 
                  priority={index < 2} 
                  sizes="(max-width: 768px) 50vw, 25vw" 
                  className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Gold border on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 group-hover:border-[var(--gold)]/60" />

                {/* Category Name */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-white/50">
                    Explore
                  </span>
                  <span className="mt-1 block font-serif text-xl text-white md:text-2xl transition-all duration-300 group-hover:tracking-wider">
                    {category.name}
                  </span>
                </div>

                {/* Hover shine effect */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}