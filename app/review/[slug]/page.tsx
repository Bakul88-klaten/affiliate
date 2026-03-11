import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getReviewBySlug, getProductBySlug, formatPrice, reviews } from "@/lib/data";

// Generate static params for all reviews
export async function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const review = getReviewBySlug(params.slug);
  if (!review) return {};
  return {
    title: review.title,
    description: review.subtitle,
  };
}

export default function ReviewPage({ params }: { params: { slug: string } }) {
  const review = getReviewBySlug(params.slug);
  const product = review ? getProductBySlug(review.productId) : null;

  if (!review || !product) notFound();

  return (
    <>
      <Navbar />

      {/* BREADCRUMB */}
      <div
        className="pt-20 pb-0 px-6 md:px-10"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="max-w-5xl mx-auto py-3 flex items-center gap-2 text-xs font-mono" style={{ color: "var(--text-dim)" }}>
          <Link href="/" className="hover:text-gold transition-colors" style={{ color: "var(--text-dim)" }}>Home</Link>
          <span style={{ color: "var(--gold-dim)" }}>›</span>
          <span style={{ color: "var(--text-dim)" }}>Review</span>
          <span style={{ color: "var(--gold-dim)" }}>›</span>
          <span style={{ color: "var(--gold)" }}>{product.name}</span>
        </div>
      </div>

      {/* ARTICLE HERO */}
      <div className="px-6 md:px-10 pt-10 pb-0">
        <div className="max-w-5xl mx-auto">
          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase mb-5 px-3 py-1.5"
            style={{ border: "1px solid var(--border-strong)", color: "var(--gold)" }}
          >
            📱 Review Lengkap · {product.category}
          </div>

          <h1
            className="font-display font-black leading-none mb-4"
            style={{
              fontSize: "clamp(1.9rem, 5vw, 3.4rem)",
              letterSpacing: "-2px",
              color: "var(--text)",
            }}
          >
            {review.title.split("—")[0]}
            <br />
            <span style={{ color: "var(--gold)" }}>
              — {review.title.split("—").slice(1).join("—")}
            </span>
          </h1>

          <p className="text-base max-w-2xl mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {review.subtitle}
          </p>

          {/* Meta */}
          <div
            className="flex items-center gap-4 flex-wrap pb-6 text-xs font-mono"
            style={{ borderBottom: "1px solid var(--border)", color: "var(--text-dim)" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold font-display"
                style={{ background: "linear-gradient(135deg, var(--gold), var(--gold-dim))", color: "#0c0a08" }}
              >
                {review.authorInitial}
              </div>
              <div>
                <div className="font-semibold" style={{ color: "var(--text)", fontFamily: "var(--font-outfit)" }}>
                  {review.authorName}
                </div>
                <div style={{ color: "var(--text-dim)" }}>{review.authorRole}</div>
              </div>
            </div>
            <span style={{ color: "var(--border-strong)" }}>|</span>
            <span>⏱ {review.readTime} MIN BACA</span>
            <span style={{ color: "var(--border-strong)" }}>|</span>
            <span>📅 {review.publishedAt}</span>
            <span style={{ color: "var(--border-strong)" }}>|</span>
            <span style={{ color: "var(--gold)" }}>✅ PENGGUNA NYATA</span>
          </div>
        </div>
      </div>

      {/* PRODUCT SCORE DISPLAY */}
      <div className="px-6 md:px-10 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Product visual */}
            <div
              className="flex items-center justify-center text-8xl relative overflow-hidden"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                minHeight: "240px",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(212,168,67,0.06) 0%, transparent 70%)",
                }}
              />
              <span className="relative z-10">{product.emoji}</span>
              <div
                className="absolute bottom-3 left-3 text-xs font-mono tracking-widest"
                style={{ color: "var(--text-dim)" }}
              >
                {product.name}
              </div>
            </div>

            {/* Score card */}
            <div
              className="p-6 flex flex-col gap-4"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              {/* Big score */}
              <div>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-display font-black"
                    style={{ fontSize: "5rem", lineHeight: 1, color: "var(--gold)" }}
                  >
                    {review.score.toFixed(1)}
                  </span>
                  <span className="text-2xl font-mono" style={{ color: "var(--text-dim)" }}>
                    /10
                  </span>
                </div>
                <p className="text-xs font-mono tracking-widest uppercase" style={{ color: "var(--text-dim)" }}>
                  // Skor Review TechPick
                </p>
              </div>

              {/* Score bars */}
              <div className="flex flex-col gap-2.5">
                {review.scores.map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className="text-xs w-28 flex-shrink-0" style={{ color: "var(--text-muted)" }}>
                      {s.label}
                    </span>
                    <div className="flex-1 h-1 rounded-full" style={{ background: "var(--surface3)" }}>
                      <div
                        className="h-full rounded-full score-bar-fill"
                        style={{
                          width: `${s.value * 10}%`,
                          background: "linear-gradient(90deg, var(--gold-dim), var(--gold))",
                        }}
                      />
                    </div>
                    <span className="text-xs font-mono w-7 text-right" style={{ color: "var(--text)" }}>
                      {s.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Verdict badge */}
              <div
                className="text-center text-xs font-bold py-2.5 tracking-wide"
                style={{
                  background: "rgba(212,168,67,0.1)",
                  border: "1px solid var(--border-strong)",
                  color: "var(--gold)",
                }}
              >
                🏆 RECOMMENDED — BEST VALUE
              </div>

              {/* Buy button */}
              <a
                href={review.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full text-center py-3.5 font-bold text-sm transition-opacity hover:opacity-85"
                style={{ background: "var(--shopee)", color: "#fff" }}
              >
                🟠 Beli di Shopee — {formatPrice(product.price)}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT + SIDEBAR */}
      <div className="px-6 md:px-10 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10">

            {/* Article body */}
            <article className="min-w-0">
              {review.content.map((section) => (
                <div key={section.id} id={section.id} className="mb-10">
                  <h2
                    className="font-display font-bold text-xl mb-4 flex items-center gap-3"
                    style={{ color: "var(--text)", letterSpacing: "-0.5px" }}
                  >
                    <span
                      className="flex-shrink-0 w-1 h-6 rounded"
                      style={{ background: "var(--gold)" }}
                    />
                    {section.heading}
                  </h2>
                  {section.body.map((para, i) => (
                    <p key={i} className="text-sm leading-loose mb-3" style={{ color: "#c0b898" }}>
                      {para}
                    </p>
                  ))}
                  {section.quote && (
                    <blockquote
                      className="my-6 px-5 py-4"
                      style={{
                        borderLeft: "3px solid var(--gold)",
                        background: "rgba(212,168,67,0.04)",
                      }}
                    >
                      <p className="text-base italic leading-relaxed" style={{ color: "var(--text)" }}>
                        &ldquo;{section.quote.text}&rdquo;
                      </p>
                      <cite
                        className="block mt-3 text-xs font-mono not-italic"
                        style={{ color: "var(--text-dim)" }}
                      >
                        {section.quote.cite}
                      </cite>
                    </blockquote>
                  )}
                </div>
              ))}

              {/* Pros & Cons */}
              <div className="mb-10">
                <h2
                  className="font-display font-bold text-xl mb-4 flex items-center gap-3"
                  style={{ color: "var(--text)" }}
                >
                  <span className="flex-shrink-0 w-1 h-6 rounded" style={{ background: "var(--gold)" }} />
                  Kelebihan &amp; Kekurangan
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    className="p-5"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderTop: "3px solid var(--green)",
                    }}
                  >
                    <h3
                      className="text-xs font-mono tracking-widest uppercase mb-4"
                      style={{ color: "var(--green)" }}
                    >
                      ✓ Kelebihan
                    </h3>
                    <ul className="space-y-2">
                      {review.pros.map((pro) => (
                        <li
                          key={pro}
                          className="flex items-start gap-2 text-sm pb-2"
                          style={{
                            color: "var(--text-muted)",
                            borderBottom: "1px solid var(--border)",
                          }}
                        >
                          <span style={{ color: "var(--green)" }} className="flex-shrink-0 font-bold">✓</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    className="p-5"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderTop: "3px solid var(--red)",
                    }}
                  >
                    <h3
                      className="text-xs font-mono tracking-widest uppercase mb-4"
                      style={{ color: "var(--red)" }}
                    >
                      ✗ Kekurangan
                    </h3>
                    <ul className="space-y-2">
                      {review.cons.map((con) => (
                        <li
                          key={con}
                          className="flex items-start gap-2 text-sm pb-2"
                          style={{
                            color: "var(--text-muted)",
                            borderBottom: "1px solid var(--border)",
                          }}
                        >
                          <span style={{ color: "var(--red)" }} className="flex-shrink-0 font-bold">✗</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Spec table */}
              <div className="mb-10">
                <h2
                  className="font-display font-bold text-xl mb-4 flex items-center gap-3"
                  style={{ color: "var(--text)" }}
                >
                  <span className="flex-shrink-0 w-1 h-6 rounded" style={{ background: "var(--gold)" }} />
                  Spesifikasi Lengkap
                </h2>
                <table
                  className="w-full text-sm"
                  style={{ border: "1px solid var(--border)" }}
                >
                  <tbody>
                    {review.specs.map((spec, i) => (
                      <tr
                        key={spec.label}
                        style={{
                          background: i % 2 === 0 ? "var(--surface)" : "var(--bg)",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <td
                          className="py-3 px-4 text-xs font-mono tracking-wide uppercase w-2/5"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {spec.label}
                        </td>
                        <td className="py-3 px-4 font-medium" style={{ color: "var(--text)" }}>
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Verdict */}
              <div
                className="p-7 mb-8"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderTop: "3px solid var(--gold)",
                }}
              >
                <p className="text-xs font-mono tracking-widest uppercase mb-2" style={{ color: "var(--gold)" }}>
                  // Kesimpulan Akhir
                </p>
                <h3
                  className="font-display font-bold text-xl mb-4"
                  style={{ color: "var(--text)", letterSpacing: "-0.5px" }}
                >
                  {review.verdictHeading}
                </h3>
                <p className="text-sm leading-loose" style={{ color: "#c0b898" }}>
                  {review.verdict}
                </p>
              </div>

              {/* Bottom CTA */}
              <div
                className="p-7 text-center mb-6"
                style={{
                  background: "rgba(212,168,67,0.05)",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <h3
                  className="font-display font-bold text-xl mb-2"
                  style={{ color: "var(--text)", letterSpacing: "-0.5px" }}
                >
                  Siap Gacor Bareng {product.shortName}? 🚀
                </h3>
                <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
                  Harga terbaik tersedia di Shopee. Klik tombol di bawah untuk cek promo terbaru!
                </p>
                <a
                  href={review.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-2 px-8 py-4 font-bold text-sm transition-all hover:opacity-85 hover:-translate-y-0.5"
                  style={{ background: "var(--shopee)", color: "#fff" }}
                >
                  🟠 Beli di Shopee — Cek Harga Sekarang
                </a>
              </div>

              {/* Disclosure */}
              <p
                className="text-xs text-center leading-relaxed font-mono py-4"
                style={{
                  color: "var(--text-dim)",
                  borderTop: "1px solid var(--border)",
                }}
              >
                ⚠️ DISCLOSURE: {review.affiliateDisclosure}
              </p>
            </article>

            {/* SIDEBAR */}
            <aside className="hidden lg:flex flex-col gap-5 self-start sticky top-24">
              {/* Buy card */}
              <div
                className="p-5 text-center"
                style={{
                  background: "var(--surface2)",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <span className="text-4xl block mb-3">{product.emoji}</span>
                <p className="font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>
                  {product.name}
                </p>
                <p
                  className="font-bold text-xl font-mono mb-4"
                  style={{ color: "var(--gold)" }}
                >
                  {formatPrice(product.price)}
                </p>
                <a
                  href={review.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="block w-full text-center py-3 font-bold text-sm transition-opacity hover:opacity-85 mb-2"
                  style={{ background: "var(--shopee)", color: "#fff" }}
                >
                  🟠 Beli di Shopee
                </a>
                <p className="text-xs font-mono" style={{ color: "var(--text-dim)" }}>
                  Harga dapat berubah sewaktu-waktu
                </p>
              </div>

              {/* TOC */}
              <div
                className="p-5"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: "var(--text-dim)" }}>
                  // Daftar Isi
                </p>
                <ul className="space-y-0">
                  {review.content.map((section, i) => (
                    <li key={section.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-center gap-2 py-2.5 text-sm transition-colors"
                        style={{ color: "var(--text-muted)" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
                      >
                        <span className="text-xs font-mono" style={{ color: "var(--gold-dim)" }}>
                          0{i + 1}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#pros-cons"
                      className="flex items-center gap-2 py-2.5 text-sm transition-colors"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <span className="text-xs font-mono" style={{ color: "var(--gold-dim)" }}>
                        0{review.content.length + 1}
                      </span>
                      Kelebihan &amp; Kekurangan
                    </a>
                  </li>
                </ul>
              </div>

              {/* Quick scores */}
              <div
                className="p-5"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: "var(--text-dim)" }}>
                  // Skor Singkat
                </p>
                <div className="space-y-2">
                  {review.scores.map((s) => (
                    <div key={s.label} className="flex justify-between items-center text-xs">
                      <span style={{ color: "var(--text-muted)" }}>{s.label}</span>
                      <span className="font-bold font-mono" style={{ color: "var(--gold)" }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                  <div
                    className="flex justify-between items-center pt-2 mt-2"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <span className="text-xs font-mono" style={{ color: "var(--text)" }}>Total</span>
                    <span
                      className="font-bold font-mono text-base"
                      style={{ color: "var(--gold)" }}
                    >
                      {review.score}/10
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
