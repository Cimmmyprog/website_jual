import { notFound } from "next/navigation";
import ProductForm from "@/components/product-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    notFound();
  }

  const serializedProduct = {
    ...product,
    price: Number(product.price),
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl tracking-tight text-[var(--foreground)]">
          Edit Product
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Update &ldquo;{product.name}&rdquo;
        </p>
      </div>

      {/* Form */}
      <div className="mx-auto max-w-lg">
        <div className="border border-[var(--border)] bg-white p-8">
          <ProductForm initialData={serializedProduct} isEditing />
        </div>
      </div>
    </div>
  );
}
