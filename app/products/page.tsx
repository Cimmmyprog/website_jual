import Navbar from "@/components/navbar";
import ProductGrid from "@/components/product-grid";
import Footer from "@/components/footer"
import { prisma } from "@/lib/prisma";



export const dynamic = "force-dynamic";

export const metadata = {
  title: "Collection — MAISON LUXE",
  description: "Browse our curated collection of luxury fashion.",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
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
      <main className="pt-28">
        {/* Page header */}
        <div className="mx-auto max-w-7xl px-6 pb-12 md:px-10 lg:px-16">
          <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
            Maison Luxe
          </span>
          <h1 className="mt-3 font-serif text-4xl tracking-tight text-[var(--foreground)] md:text-5xl lg:text-6xl">
            The Collection
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--muted)]">
            Each piece is thoughtfully curated for those who appreciate the
            finest in craftsmanship and design.
          </p>
        </div>

        <ProductGrid products={serializedProducts} />
      </main>
      <Footer />
    </>
  );
}
