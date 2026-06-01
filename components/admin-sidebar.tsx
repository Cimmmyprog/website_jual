"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Orders", href: "/orders" },
  { label: "Add Product", href: "/products/new" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-[var(--border)] bg-white">
      {/* Logo */}
      <div className="border-b border-[var(--border)] px-6 py-6">
        <Link
          href="/dashboard"
          className="font-serif text-lg tracking-[0.15em] text-black"
        >
          MAISON LUXE
        </Link>
        <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[var(--muted)]">
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-sm px-3 py-2.5 text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
                    isActive
                      ? "bg-[var(--foreground)] text-black"
                      : "text-black/40 hover:bg-[var(--border)]/90"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom actions */}
      <div className="border-t border-[var(--border)] p-4">
        <Link
          href="/"
          className="mb-2 block rounded-sm px-3 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
        >
          ← View Site
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full rounded-sm px-3 py-2.5 text-left text-[10px] uppercase tracking-[0.2em] text-red-400 transition-colors hover:text-red-500"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}
