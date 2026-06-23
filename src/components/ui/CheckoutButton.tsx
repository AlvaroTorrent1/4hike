"use client";

import { useState } from "react";

type CheckoutButtonProps = {
  productSlug: string;
  priceId?: string;
  label: string;
  className?: string;
};

export function CheckoutButton({
  productSlug,
  priceId,
  label,
  className = "",
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productSlug, priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.message ?? "Checkout no disponible. Configura Stripe.");
      }
    } catch {
      alert("Error al iniciar checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCheckout}
      disabled={loading}
      className={`btn-shimmer rounded-full px-8 py-3.5 text-sm font-semibold text-rock disabled:opacity-50 ${className}`}
      data-cursor="expand"
    >
      {loading ? "..." : label}
    </button>
  );
}
