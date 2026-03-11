import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import Link from "next/link";

const CATEGORIES = [
  { icon: "📱", name: "Smartphone",  count: 1 },
  { icon: "💻", name: "Laptop",      count: 0 },
  { icon: "🎧", name: "Audio",       count: 0 },
  { icon: "⌚", name: "Smartwatch",  count: 0 },
  { icon: "📷", name: "Kamera",      count: 0 },
  { icon: "🎮", name: "Gaming",      count: 0 },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center px-6 md:px-10 pt-24 pb-16 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 65% 40%, rgba(212,168,67,0.07) 0%, transparent 65%)",
            }}
          />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(212,168,67,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,67,0.06) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase mb-7 px-3 py-1.5"
            style={{
              border: "1px solid var(--border-strong)",
              color: "var(--gold)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--gold)" }} />
            Gadget Curator Indonesia
          </div>

          {/* Heading */}
          <h1
            className="font-display font-black leading-none mb-6"
            style={{ fontSize: "clamp(3.2rem, 9vw, 7rem)", letterSpacing: "-3px" }}
          >
            <span style={{ color: "var(--text)" }}>Gadget</span>{" "}
            <span className="text-gold-shimmer font-display">Tepat,</span>
            <br />
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(212,168,67,0.3)",
              }}
            >
              Harga
            </span>{" "}
            <span style={{ color: "var(--text)" }}>Terbaik.</span>
          </h1>

          <p
            className="text-lg max-w-xl mb-10 leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Review jujur dari pengguna nyata, bukan sekadar unboxing. Kami bantu kamu
            pilih gadget yang tepat dengan harga terbaik dari Tokopedia &amp; Shopee.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="#rekomendasi"
              className="px-7 py-3.5 font-semibold text-sm transition-all duration-200 hover:opacity-85 hover:-translate-y-0.5"
              style={{
                background: "var(--gold)",
                color: "#0c0a08",
                clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
              }}
            >
              Lihat Rekomendasi →
            </a>
            <a
              href="#review"
              className="px-7 py-3.5 font-semibold text-sm transition-all duration-200"
              style={{
                border: "1px solid var(--border-strong)",
                color: "var(--text)",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--gold)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)")}
            >
              Baca Review
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex gap-8 mt-16 pt-8 flex-wrap"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {[
              { num: "100%", label: "Review Jujur" },
              { num: "2+",   label: "Tahun Pengalaman" },
              { num: "2",    label: "Platform Belanja" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-display font-bold text-3xl"
                  style={{ color: "var(--gold)" }}
                >
                  {s.num}
                </div>
                <div className="text-xs font-mono tracking-widest uppercase mt-1" style={{ color: "var(--text-dim)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-divider mx-10" />

      {/* ── KATEGORI ── */}
      <section id="kategori" className="py-16 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-xs font-mono tracking-widest" style={{ color: "var(--gold)" }}>01</span>
            <h2 className="font-display font-bold text-3xl tracking-tight" style={{ color: "var(--text)" }}>
              Kategori
            </h2>
            <div className="flex-1 h-px max-w-xs" style={{ background: "var(--border)" }} />
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-px" style={{ background: "var(--border)" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                className="flex flex-col items-center py-6 px-4 gap-2 transition-colors duration-200 group"
                style={{ background: "var(--surface)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--surface2)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--surface)")}
              >
                <span className="text-3xl group-hover:animate-float">{cat.icon}</span>
                <span className="text-xs font-semibold" style={{ color: "var(--text)" }}>{cat.name}</span>
                <span className="text-xs font-mono" style={{ color: "var(--text-dim)" }}>{cat.count} review</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── REKOMENDASI ── */}
      <section id="rekomendasi" className="py-16 px-6 md:px-10" style={{ background: "var(--surface)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-xs font-mono tracking-widest" style={{ color: "var(--gold)" }}>02</span>
            <h2 className="font-display font-bold text-3xl tracking-tight" style={{ color: "var(--text)" }}>
              Rekomendasi Pilihan
            </h2>
            <div className="flex-1 h-px max-w-xs" style={{ background: "var(--border)" }} />
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}

              {/* Coming soon placeholders */}
              {Array.from({ length: Math.max(0, 3 - products.length) }).map((_, i) => (
                <div
                  key={`soon-${i}`}
                  className="flex flex-col items-center justify-center gap-3 p-10 text-center"
                  style={{
                    border: "1px dashed var(--border)",
                    minHeight: "280px",
                    background: "var(--bg)",
                  }}
                >
                  <span className="text-3xl opacity-30">⏳</span>
                  <p className="text-xs font-mono tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
                    Segera Hadir
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                    Review berikutnya sedang disiapkan
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "var(--text-muted)" }}>Belum ada produk.</p>
          )}
        </div>
      </section>

      {/* ── REVIEW ── */}
      <section id="review" className="py-16 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-xs font-mono tracking-widest" style={{ color: "var(--gold)" }}>03</span>
            <h2 className="font-display font-bold text-3xl tracking-tight" style={{ color: "var(--text)" }}>
              Review Terbaru
            </h2>
            <div className="flex-1 h-px max-w-xs" style={{ background: "var(--border)" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {products.filter((p) => p.hasReview).map((p) => (
              <Link
                key={p.id}
                href={`/review/${p.slug}`}
                className="group flex gap-5 p-5 transition-all duration-200"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
              >
                <div
                  className="flex-shrink-0 w-20 h-20 flex items-center justify-center text-4xl"
                  style={{ background: "var(--surface2)" }}
                >
                  {p.emoji}
                </div>
                <div>
                  <p className="text-xs font-mono tracking-widest mb-1" style={{ color: "var(--gold-dim)" }}>
                    {p.category.toUpperCase()} · REVIEW
                  </p>
                  <h3 className="font-semibold text-base leading-snug mb-2" style={{ color: "var(--text)" }}>
                    {p.name}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {p.excerpt}
                  </p>
                  <p className="text-xs mt-2 font-semibold" style={{ color: "var(--gold)" }}>
                    Baca Review →
                  </p>
                </div>
              </Link>
            ))}

            {/* Coming soon */}
            <div
              className="flex items-center justify-center gap-3 p-8"
              style={{ border: "1px dashed var(--border)", background: "var(--bg)" }}
            >
              <span className="text-2xl opacity-30">✍️</span>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                Review selanjutnya sedang ditulis...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section
        className="py-16 px-6 md:px-10 text-center relative overflow-hidden"
        style={{ background: "var(--surface2)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 50% 50% at 50% 0%, rgba(212,168,67,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-lg mx-auto">
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--text)", letterSpacing: "-1px" }}
          >
            Jangan Ketinggalan{" "}
            <span style={{ color: "var(--gold)" }}>Deal Terbaik.</span>
          </h2>
          <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
            Daftar dan dapat notifikasi review gadget terbaru & promo eksklusif.
          </p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="emailkamu@gmail.com"
              className="flex-1 px-4 py-3 text-sm outline-none"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            />
            <button
              className="px-5 py-3 text-sm font-bold transition-opacity hover:opacity-85"
              style={{ background: "var(--gold)", color: "#0c0a08" }}
              onClick={() => alert("Terima kasih! Kamu akan dapat info terbaru. 🎉")}
            >
              Daftar
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
