import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total),
    0
  );

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl tracking-tight">Orders</h1>
          <p className="mt-1 text-sm">Manage customer orders</p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Total Orders
          </p>
          <p className="mt-2 font-serif text-3xl text-[var(--foreground)]">
            {orders.length}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Total Revenue
          </p>
          <p className="mt-2 font-serif text-3xl text-[var(--foreground)]">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="border border-[var(--border)] bg-black p-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Pending Orders
          </p>
          <p className="mt-2 font-serif text-3xl text-[var(--foreground)]">
            {orders.filter((o) => o.status === "PENDING").length}
          </p>
        </div>
      </div>

      {/* Orders table */}
      <div className="border border-[var(--border)] bg-black">
        <div className="border-b border-[var(--border)] px-6 py-4">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)]">
            All Orders ({orders.length})
          </h2>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center py-16">
            <p className="font-serif text-xl text-[var(--muted)]">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  <th className="px-6 py-4 font-normal">Order</th>
                  <th className="px-6 py-4 font-normal">Customer</th>
                  <th className="px-6 py-4 font-normal">Items</th>
                  <th className="px-6 py-4 font-normal">Total</th>
                  <th className="px-6 py-4 font-normal">Status</th>
                  <th className="hidden px-6 py-4 font-normal md:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-[var(--border)]/50 transition-colors hover:bg-[var(--background)]"
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono text-[11px] text-[var(--foreground)]">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-[var(--foreground)]">{order.name}</p>
                        <p className="text-[10px] text-[var(--muted)]">{order.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--muted)]">
                      {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                    </td>
                    <td className="px-6 py-4 text-[var(--foreground)]">
                      {formatPrice(Number(order.total))}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.15em] ${
                          order.status === "PENDING"
                            ? "border-yellow-500/30 bg-yellow-500/5 text-yellow-500"
                            : order.status === "COMPLETED"
                            ? "border-green-500/30 bg-green-500/5 text-green-500"
                            : order.status === "CANCELLED"
                            ? "border-red-500/30 bg-red-500/5 text-red-500"
                            : "border-[var(--border)] text-[var(--muted)]"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="hidden px-6 py-4 text-[10px] text-[var(--muted)] md:table-cell">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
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
