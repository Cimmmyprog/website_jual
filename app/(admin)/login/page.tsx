"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid credentials. Please try again.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
      <div className="w-full max-w-sm px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-serif text-2xl tracking-[0.15em] text-[var(--foreground)]">
            MAISON LUXE
          </h1>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
            Admin Access
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3">
              <p className="text-xs text-red-600">{error}</p>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              autoComplete="email"
              className="mt-2 w-full border-b border-[var(--border)] bg-transparent px-1 py-3 text-sm text-[var(--foreground)] transition-colors focus:border-[var(--foreground)] focus:outline-none"
              placeholder="admin@maisonluxe.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              autoComplete="current-password"
              className="mt-2 w-full border-b border-[var(--border)] bg-transparent px-1 py-3 text-sm text-[var(--foreground)] transition-colors focus:border-[var(--foreground)] focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-8 w-full border border-[var(--foreground)] bg-[var(--foreground)] py-3.5 text-[11px] uppercase tracking-[0.25em] text-black transition-all duration-300 hover:bg-[var(--foreground)]/90 disabled:opacity-50"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
