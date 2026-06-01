import ProductForm from "@/components/product-form";

export default function NewProductPage() {
  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl tracking-tight text-[var(--foreground)]">
          Add Product
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Add a new piece to your collection
        </p>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-lg">
        <div className="border border-[var(--border)] bg-white p-8">
          <ProductForm />
        </div>
      </div>
    </div>
  );
}
