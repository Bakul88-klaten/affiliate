import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="mt-auto py-8 px-6 md:px-10"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="font-display font-bold text-base" style={{ color: "var(--gold)" }}>
          Tech<span style={{ color: "var(--text)" }}>Pick</span>
          <span style={{ color: "var(--text-muted)" }}>.id</span>
        </Link>

        <p className="text-xs text-center" style={{ color: "var(--text-dim)" }}>
          © {new Date().getFullYear()} TechPick.id — Review Gadget Jujur dari Pengguna Nyata
        </p>

        <div className="flex gap-5">
          {["Tentang", "Kontak", "Disclaimer", "Privacy"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-xs transition-colors"
              style={{ color: "var(--text-dim)" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--gold)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-dim)")}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
