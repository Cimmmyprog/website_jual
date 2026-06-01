import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/navbar";
import CartDrawer from "@/components/cart-drawer";
import Footer from "@/components/footer";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import AddToCartButton from "./add-to-cart-button";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    return { title: "Product Not Found — MAISON LUXE" };
  }

  return {
    title: `${product.name} — MAISON LUXE`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-28">
        <div className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-16">
          {/* Breadcrumb */}
          <nav className="mb-10">
            <Link
              href="/products"
              className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              ← Back to Collection
            </Link>
          </nav>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {/* Image */}
            <div className="aspect-[3/4] overflow-hidden bg-[var(--border)]/20">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                    No Image
                  </span>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--muted)]">
                Maison Luxe
              </span>
              <h1 className="mt-3 font-serif text-3xl tracking-tight text-[var(--foreground)] md:text-4xl">
                {product.name}
              </h1>
              <p className="mt-6 text-2xl font-light text-[var(--foreground)]">
                {formatPrice(Number(product.price))}
              </p>
              <p className="mt-8 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                {product.description}
              </p>

              {/* Add to Cart with Size Selection */}
              <AddToCartButton
                productId={product.id}
                name={product.name}
                price={Number(product.price)}
                imageUrl={product.imageUrl}
              />

              {/* Details */}
              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]">
                    Product Details
                    <span className="text-sm transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {product.description ||
                      "Premium quality materials. Expert craftsmanship."}
                  </p>
                </details>
                <details className="group mt-4">
                  <summary className="flex cursor-pointer items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]">
                    Shipping & Returns
                    <span className="text-sm transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    Complimentary shipping on all orders. Free returns within 30
                    days of delivery.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
