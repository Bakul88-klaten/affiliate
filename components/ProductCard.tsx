"use client";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/data";

const BADGE_STYLES: Record<string, { label: string; bg: string; color: string }> = {
  hot:  { label: "🔥 Hot",    bg: "#c0392b", color: "#fff" },
  new:  { label: "✨ Baru",   bg: "var(--gold)", color: "#000" },
  deal: { label: "💰 Deal",   bg: "#2d6a4f", color: "#fff" },
};

export default function ProductCard({ product }: { product: Product }) {
  const badge = product.badge ? BADGE_STYLES[product.badge] : null;
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group relative overflow-hidden flex flex-col transition-all duration-300"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Badge */}
      {badge && (
        <span
          className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 font-mono tracking-widest"
          style={{ background: badge.bg, color: badge.color }}
        >
          {badge.label}
        </span>
      )}

      {/* Discount badge */}
      {discount > 0 && (
        <span
          className="absolute top-3 right-3 z-10 text-xs font-bold px-2 py-1"
          style={{ background: "rgba(212,168,67,0.15)", color: "var(--gold)", border: "1px solid var(--border-strong)" }}
        >
          -{discount}%
        </span>
      )}

      {/* Image placeholder */}
      <div
        className="w-full flex items-center justify-center text-6xl py-10 relative overflow-hidden"
        style={{ background: "var(--surface2)", minHeight: "180px" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(212,168,67,0.05) 0%, transparent 70%)",
          }}
        />
        <span className="relative z-10 group-hover:animate-float transition-all">
          {product.emoji}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <p className="text-xs font-mono tracking-widest mb-1" style={{ color: "var(--gold-dim)" }}>
            {product.category.toUpperCase()}
          </p>
          <h3
            className="font-semibold text-base leading-snug"
            style={{ color: "var(--text)" }}
          >
            {product.name}
          </h3>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((s) => (
              <span key={s} className="text-sm" style={{ color: s <= Math.round(product.rating) ? "var(--gold)" : "var(--text-dim)" }}>
                ★
              </span>
            ))}
          </div>
          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            ({product.reviewCount.toLocaleString("id-ID")})
          </span>
        </div>

        <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)" }}>
          {product.excerpt}
        </p>

        {/* Price */}
        <div>
          <div className="font-bold text-xl font-mono" style={{ color: "var(--gold)" }}>
            {formatPrice(product.price)}
          </div>
          {product.originalPrice && (
            <div className="text-xs font-mono line-through" style={{ color: "var(--text-dim)" }}>
              {formatPrice(product.originalPrice)}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          {product.hasReview && (
            <Link
              href={`/review/${product.slug}`}
              className="flex-1 text-center text-xs font-semibold py-2.5 px-3 transition-all duration-200"
              style={{
                border: "1px solid var(--border-strong)",
                color: "var(--gold)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(212,168,67,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              Baca Review
            </Link>
          )}
          <a
            href={product.shopeeUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="flex-1 text-center text-xs font-bold py-2.5 px-3 transition-opacity duration-200 hover:opacity-85"
            style={{ background: "var(--shopee)", color: "#fff" }}
          >
            🟠 Shopee
          </a>
          {product.tokopediaUrl && (
            <a
              href={product.tokopediaUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="flex-1 text-center text-xs font-bold py-2.5 px-3 transition-opacity duration-200 hover:opacity-85"
              style={{ background: "var(--tokped)", color: "#fff" }}
            >
              🟢 Tokped
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
