import AdminSidebar from "@/components/admin-sidebar";

export const metadata = {
  title: "sesion login — MAISON LUXE",
  description: "Admin dashboard for Maison Luxe.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-auto bg-[var(--background)]">
        {children}
      </main>
    </div>
  );
}
