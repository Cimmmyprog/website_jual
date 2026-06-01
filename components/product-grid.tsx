import ProductCard from "./product-card";

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
}

export default function ProductGrid({
  products,
  title,
  subtitle,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
          <div className="flex flex-col items-center justify-center py-20">
            <p className="font-serif text-2xl text-[var(--muted)]">
              No products yet
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              The collection is being curated.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        {/* Section header */}
        {(title || subtitle) && (
          <div className="mb-12 md:mb-16">
            {title && (
              <h2 className="font-serif text-3xl tracking-tight md:text-4xl lg:text-5xl">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-sm text-[var(--muted)] md:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
