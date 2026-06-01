import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer";
import { prisma } from "@/lib/prisma";
import Category from "@/components/category";
import Reveal from "@/components/reveal";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  const serializedProducts = products.map((p) => ({
    ...p,
    price: Number(p.price),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        {/* Categories */}
        <Category />

        {/* Featured Products */}
        <ProductGrid
          products={serializedProducts}
          title="Featured Collection"
          subtitle="Curated pieces for the discerning wardrobe."
        />

        {/* Editorial section dengan animasi Reveal */}
          <section className="bg-[var(--foreground)] py-20 md:py-28 text-white dark:text-black">
            <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.35em] text-black/40">
                    Editorial
                  </span>
                  <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                    The Art of
                    <br />
                    Timeless Style
                  </h2>
                </div>
                <div className="flex items-end">
                  <p className="text-sm leading-relaxed text-black/60 md:text-base">
                    At Maison Luxe, we believe true luxury lies in the details.
                    Each piece in our collection is a testament to exceptional
                    craftsmanship, designed to transcend seasons and trends.
                  </p>
                </div>
              </div>
            </div>
          </section>
      </main>
      <Footer />
    </>
  );
}