import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl tracking-tight ]">
            Dashboard
          </h1>
          <p className="mt-1 text-sm ">
            Manage your product collection
          </p>
        </div>
        <Link
          href="/products/new"
          className="border border-[var(--foreground)] bg-[var(--foreground)] px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-black transition-all duration-300 hover:bg-[var(--foreground)]/90"
        >
          Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Total Products
          </p>
          <p className="mt-2 font-serif text-3xl text-[var(--foreground)]">
            {products.length}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Latest Addition
          </p>
          <p className="mt-2 font-serif text-sm text-[var(--foreground)]">
            {products.length > 0
              ? new Date(products[0].createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "—"}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Inventory Value
          </p>
          <p className="mt-2 font-serif text-3xl text-[var(--foreground)]">
            {formatPrice(
              products.reduce(
                (sum, p) => sum + Number(p.price),
                0
              )
            )}
          </p>
        </div>
      </div>

      {/* Products table */}
      <div className="border border-[var(--border)] bg-black">
        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]">
            All Products ({products.length})
          </h2>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center py-16">
            <p className="font-serif text-xl text-[var(--muted)]">
              No products yet
            </p>
            <Link
              href="/admin/products/new"
              className="mt-4 text-[11px] uppercase tracking-[0.25em] text-[var(--gold)] transition-colors hover:text-[var(--gold-light)]"
            >
              Add your first product →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  <th className="px-6 py-4 font-normal">Product</th>
                  <th className="px-6 py-4 font-normal">Price</th>
                  <th className="hidden px-6 py-4 font-normal md:table-cell">
                    Date Added
                  </th>
                  <th className="px-6 py-4 font-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-[var(--border)]/50 transition-colors hover:bg-[var(--background)]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-10 flex-shrink-0 overflow-hidden bg-[var(--border)]/20">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="h-full w-full object-cover fill-background"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[var(--border)]/10" />
                          )}
                        </div>
                        <span className="font-medium text-[var(--foreground)]">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--muted)]">
                      {formatPrice(Number(product.price))}
                    </td>
                    <td className="hidden px-6 py-4 text-[var(--muted)] md:table-cell">
                      {new Date(product.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/products/${product.id}/edit`}
                          className="text-[10px] uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors hover:text-[var(--gold)]"
                        >
                          Edit
                        </Link>
                        <DeleteButton productId={product.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

async function deleteProduct(formData: FormData) {
  "use server";
  const productId = formData.get("productId") as string;
  const { prisma } = await import("@/lib/prisma");
  await prisma.product.delete({ where: { id: productId } });
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

function DeleteButton({ productId }: { productId: string }) {
  return (
    <form action={deleteProduct}>
      <input type="hidden" name="productId" value={productId} />
      <button
        type="submit"
        className="text-[10px] uppercase tracking-[0.2em] text-red-400 transition-colors hover:text-red-500"
      >
        Delete
      </button>
    </form>
  );
}
