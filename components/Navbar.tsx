"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        background: scrolled ? "rgba(12,10,8,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(212,168,67,0.12)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.3s ease",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between"
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <span
          className="font-display font-bold text-xl tracking-tight"
          style={{ color: "var(--gold)" }}
        >
          Tech
          <span style={{ color: "var(--text)" }}>Pick</span>
          <span style={{ color: "var(--gold-dim)" }}>.</span>
          <span style={{ color: "var(--text-muted)" }}>id</span>
        </span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {[
          { label: "Rekomendasi", href: "/#rekomendasi" },
          { label: "Review",      href: "/#review" },
          { label: "Kategori",    href: "/#kategori" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: "var(--text-muted)" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-muted)")}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block h-px w-6 transition-all duration-200"
            style={{ background: "var(--gold)" }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 py-4 flex flex-col gap-1"
          style={{
            background: "rgba(12,10,8,0.98)",
            borderBottom: "1px solid var(--border)",
            backdropFilter: "blur(20px)",
          }}
        >
          {[
            { label: "Rekomendasi", href: "/#rekomendasi" },
            { label: "Review",      href: "/#review" },
            { label: "Kategori",    href: "/#kategori" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-6 py-3 text-sm font-medium transition-colors"
              style={{ color: "var(--text-muted)" }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
