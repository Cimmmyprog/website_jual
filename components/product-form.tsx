"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation"
import Image from "next/image";


interface ProductFormProps {
  initialData?: {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
  };
  isEditing?: boolean;
}

export default function ProductForm({
  initialData,
  isEditing = false,
}: ProductFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.imageUrl || null
  );

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price?.toString() || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Validate
      if (!formData.name.trim()) {
        throw new Error("Product name is required");
      }
      if (!formData.price || isNaN(parseFloat(formData.price))) {
        throw new Error("Valid price is required");
      }

      let imageUrl = initialData?.imageUrl || "";

      // Upload image if new file selected
      const fileInput = fileInputRef.current;
      if (fileInput?.files?.[0]) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", fileInput.files[0]);

        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: uploadFormData,
        });

        if (!uploadRes.ok) {
          const uploadErr = await uploadRes.json();
          throw new Error(uploadErr.error || "Failed to upload image");
        }

        const uploadData = await uploadRes.json();
        imageUrl = uploadData.url;
      }

      // Submit product
      const method = isEditing ? "PATCH" : "POST";
      const url = isEditing
        ? `/api/admin/products?id=${initialData?.id}`
        : "/api/admin/products";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          imageUrl,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to save product");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}

      {/* Image upload */}
      <div>
        <label className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
          Product Image
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="group relative flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden border border-[var(--border)] transition-colors hover:border-[var(--foreground)]"
        >
          {imagePreview ? (
            <div className="relative h-full w-full">
              <Image
                src={imagePreview}
                alt="Preview"
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl text-[var(--muted)]">+</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Click to upload
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/[0.02]" />
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />
      </div>

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Product Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Silk Evening Gown"
          className="w-full border-b border-[var(--border)] bg-transparent px-1 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 transition-colors focus:border-[var(--foreground)] focus:outline-none"
        />
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Describe the product..."
          className="w-full resize-none border border-[var(--border)] bg-transparent px-3 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 transition-colors focus:border-[var(--foreground)] focus:outline-none"
        />
      </div>

      {/* Price */}
      <div>
        <label
          htmlFor="price"
          className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"
        >
          Price (Rp)
        </label>
        <input
          type="number"
          id="price"
          name="price"
          step="0.01"
          min="0"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          className="w-full border-b border-[var(--border)] bg-transparent px-1 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/50 transition-colors focus:border-[var(--foreground)] focus:outline-none"
        />
      </div>

      {/* Submit */}
      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="border border-[var(--foreground)] bg-[var(--foreground)] px-8 py-3 text-[11px] uppercase tracking-[0.25em] text-white transition-all duration-300 hover:bg-[var(--foreground)]/90 disabled:opacity-50"
        >
          {isSubmitting
            ? "Saving..."
            : isEditing
              ? "Update Product"
              : "Add Product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-[var(--border)] px-8 py-3 text-[11px] uppercase tracking-[0.25em] text-[var(--muted)] transition-colors hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
