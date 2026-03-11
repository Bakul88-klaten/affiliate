# TechPick.id — Next.js Affiliate Website

Website affiliate gadget dengan tema **Dark Gold Premium**, dibangun dengan Next.js 14 + TypeScript + Tailwind CSS.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Buka di browser
# http://localhost:3000
```

---

## 📁 Struktur Project

```
techpick/
├── app/
│   ├── layout.tsx          # Root layout + fonts
│   ├── page.tsx            # Halaman utama (homepage)
│   ├── globals.css         # Global styles + Dark Gold theme
│   └── review/
│       └── [slug]/
│           └── page.tsx    # Halaman review dinamis
├── components/
│   ├── Navbar.tsx          # Navigasi
│   ├── Footer.tsx          # Footer
│   └── ProductCard.tsx     # Card produk
├── lib/
│   └── data.ts             # ⭐ SEMUA DATA PRODUK & REVIEW DI SINI
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## ✍️ Cara Tambah Konten Baru

### Tambah Produk Baru

Buka `lib/data.ts`, tambahkan objek ke array `products`:

```typescript
{
  id: "nama-produk-unik",
  slug: "nama-produk-url-friendly",
  name: "Nama Produk Lengkap",
  shortName: "Nama Pendek",
  category: "Smartphone",       // Smartphone | Laptop | Audio | dll
  emoji: "📱",
  badge: "new",                 // "hot" | "new" | "deal" | undefined
  price: 2500000,
  originalPrice: 3000000,       // opsional
  rating: 4.7,
  reviewCount: 500,
  shopeeUrl: "https://s.shopee.co.id/linkmu",
  tokopediaUrl: "https://...",  // opsional
  excerpt: "Deskripsi singkat produk maksimal 2 kalimat.",
  hasReview: true,              // true jika sudah ada review
},
```

### Tambah Review Baru

Tambahkan objek ke array `reviews` di `lib/data.ts`. Ikuti struktur yang sudah ada (review Motorola G45 sebagai contoh). Pastikan `slug` sama dengan `slug` produknya.

---

## 🌐 Deploy ke Vercel

```bash
# 1. Push ke GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/techpick-id.git
git push -u origin main

# 2. Buka vercel.com → Import repo → Deploy otomatis ✅
```

Vercel akan otomatis detect Next.js dan deploy tanpa konfigurasi tambahan.

---

## 🎨 Kustomisasi Tema

Edit variabel warna di `app/globals.css`:

```css
:root {
  --gold:       #d4a843;   /* Warna emas utama */
  --gold-light: #e8c470;   /* Emas terang */
  --bg:         #0c0a08;   /* Background gelap */
  --text:       #f0ead8;   /* Teks utama */
}
```

---

## 📈 Rencana Update (per 10 Artikel)

- [ ] Batch 1 (1-10):   Halaman dasar + review smartphone
- [ ] Batch 2 (11-20):  Tambah filter kategori + search
- [ ] Batch 3 (21-30):  Halaman perbandingan produk
- [ ] Batch 4 (31-40):  SEO optimization + sitemap
- [ ] Batch 5 (41-50):  Newsletter real (Mailchimp/Resend)
