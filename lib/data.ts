// ============================================================
// lib/data.ts
// Tambah produk & review baru di sini. Mudah dikelola!
// ============================================================

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  emoji: string;
  badge?: "hot" | "new" | "deal";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  shopeeUrl: string;
  tokopediaUrl?: string;
  excerpt: string;
  hasReview: boolean;
};

export type Review = {
  slug: string;
  productId: string;
  title: string;
  subtitle: string;
  authorName: string;
  authorRole: string;
  authorInitial: string;
  publishedAt: string;
  readTime: number;
  score: number;
  scores: {
    label: string;
    value: number;
  }[];
  verdict: string;
  verdictHeading: string;
  content: ReviewSection[];
  pros: string[];
  cons: string[];
  specs: { label: string; value: string }[];
  shopeeUrl: string;
  tokopediaUrl?: string;
  affiliateDisclosure: string;
};

export type ReviewSection = {
  id: string;
  heading: string;
  body: string[];
  quote?: { text: string; cite: string };
};

// ============================================================
// DATA PRODUK
// ============================================================
export const products: Product[] = [
  {
    id: "motorola-g45",
    slug: "motorola-moto-g45-5g",
    name: "Motorola Moto G45 5G",
    shortName: "Moto G45 5G",
    category: "Smartphone",
    emoji: "📱",
    badge: "hot",
    price: 2325000,
    originalPrice: 2799000,
    rating: 4.8,
    reviewCount: 1240,
    shopeeUrl: "https://s.shopee.co.id/3qIHWt0Ade?share_channel_code=1",
    excerpt:
      "HP ringan dan stabil andalan ojol. Tidak panas, baterai tahan 12 jam kerja, dan harga di bawah 2,5 juta.",
    hasReview: true,
  },
  // Tambah produk baru di sini 👇
];

// ============================================================
// DATA REVIEW LENGKAP
// ============================================================
export const reviews: Review[] = [
  {
    slug: "motorola-moto-g45-5g",
    productId: "motorola-g45",
    title: "Motorola Moto G45 5G — HP Andalan Ojol yang Bikin Orderan Gacor",
    subtitle:
      "Ringan, dingin, stabil seharian. Diuji langsung 2 tahun di jalanan sebagai driver ojek online.",
    authorName: "Rio",
    authorRole: "Driver Ojek Online · Surakarta, Jawa Tengah",
    authorInitial: "R",
    publishedAt: "Maret 2025",
    readTime: 5,
    score: 9.0,
    scores: [
      { label: "Performa",        value: 8.8 },
      { label: "Baterai",         value: 8.2 },
      { label: "Suhu & Stabilitas", value: 9.5 },
      { label: "Harga vs Value",  value: 9.7 },
      { label: "Kamera",          value: 8.0 },
    ],
    verdict:
      "Setelah hampir dua tahun menemani saya di jalanan, jawaban saya tegas: sangat layak beli — terutama untuk kamu yang bekerja sebagai driver ojek online atau siapa pun yang butuh HP handal seharian. Di harga sekitar Rp 2,3 juta, kamu mendapat HP 5G dengan chipset efisien yang tidak panas, bobot ringan, dan ekosistem Motorola yang bersih. Tidak ada pesaing di harga segini yang menawarkan paket komplit seperti ini.",
    verdictHeading: "Motorola Moto G45 5G — Investasi Terbaik untuk Ojol",
    pros: [
      "Tidak mudah panas meski dipakai seharian",
      "Bobot ringan 183g, nyaman digenggam lama",
      "Pengaturan background app yang fleksibel",
      "5G — notifikasi orderan lebih cepat",
      "Harga terjangkau, value for money terbaik",
      "Layar 120Hz mulus untuk scroll & navigasi",
      "Tahan percikan air (IP52)",
      "Cas cepat 20W TurboPower",
    ],
    cons: [
      "Tidak ada NFC (tidak bisa tap to pay)",
      "Kapasitas baterai standar, perlu cas siang",
      "Layar IPS LCD, bukan AMOLED",
      "Kamera makro 2MP kurang berkesan",
      "Tidak ada wireless charging",
    ],
    specs: [
      { label: "Layar",        value: '6.5" IPS LCD, 120Hz, Gorilla Glass 3' },
      { label: "Chipset",      value: "Qualcomm Snapdragon 6s Gen 3 (6nm)" },
      { label: "RAM / Storage",value: "8GB RAM / 256GB (expandable 1TB)" },
      { label: "Kamera Belakang", value: "50MP + 2MP Macro · Video 1080p@30fps" },
      { label: "Kamera Depan", value: "16MP Wide · Video 1080p@30fps" },
      { label: "Baterai",      value: "5.000 mAh · Cas Cepat 20W TurboPower" },
      { label: "OS",           value: "Android 14 (update ke Android 15)" },
      { label: "Jaringan",     value: "5G, Dual SIM Hybrid" },
      { label: "Dimensi",      value: "162.7 × 74.6 × 8mm · 183 gram" },
      { label: "Ketahanan",    value: "IP52 (tahan percikan air & debu)" },
      { label: "Audio",        value: "Speaker Stereo, Dolby Atmos, Jack 3.5mm" },
      { label: "Warna",        value: "Brilliant Blue, Brilliant Green, Viva Magenta" },
      { label: "Harga",        value: "~Rp 2.325.000 – Rp 2.599.000" },
    ],
    content: [
      {
        id: "intro",
        heading: "Kenapa Harus Baca Review Ini?",
        body: [
          "Banyak review HP di internet ditulis oleh tech reviewer yang pakai ponsel cuma seminggu, lalu dikembalikan. Review ini berbeda. Saya, Rio, adalah driver ojek online aktif di Surakarta yang sudah menggunakan Motorola Moto G45 5G selama hampir dua tahun penuh — dari pagi buta sampai tengah malam, dalam terik matahari, hujan, dan kondisi jalanan yang sesungguhnya.",
          "Jadi kalau kamu sesama ojol, atau butuh HP yang kuat dipakai kerja keras seharian, review ini dibuat khusus untukmu.",
        ],
        quote: {
          text: "Sebelum pakai Motorola G45, saya susah tembus 20 orderan sehari. Setelah ganti ke HP ini, rata-rata 20 orderan jadi konsisten — bahkan tanpa langganan. HP yang stabil itu bukan soal mewah, tapi soal bisa diandalkan.",
          cite: "— Rio, Driver GrabBike & GoJek · Surakarta",
        },
      },
      {
        id: "desain",
        heading: "Desain & Kenyamanan Genggam",
        body: [
          "Salah satu hal yang langsung terasa begitu memegang Moto G45 adalah bobotnya yang sangat ringan, hanya 183 gram. Bagi driver ojol yang memegang HP berjam-jam — baik untuk navigasi, cek orderan, maupun komunikasi dengan pelanggan — berat HP itu urusan serius.",
          "Bagian belakangnya dilapisi bahan vegan leather bertekstur, bukan plastik licin biasa. Ini bikin HP tidak mudah terlepas dari tangan, bahkan saat tangan berkeringat di siang hari. Sertifikasi IP52 juga membuat HP ini tahan percikan air, jadi tidak panik saat kehujanan di jalan.",
        ],
      },
      {
        id: "performa",
        heading: "Performa Harian: Stabil Tanpa Drama",
        body: [
          "Di balik layarnya ada Qualcomm Snapdragon 6s Gen 3 (6nm) — chipset yang sangat efisien. Artinya prosesor ini tidak rakus baterai dan yang paling penting: tidak mudah panas. Ini poin kritis buat ojol.",
          "Bayangkan pakai Maps, Gojek, Grab, dan WhatsApp jalan bersamaan di bawah sinar matahari selama berjam-jam. Banyak HP di harga segini langsung throttle dan lemot karena kepanasan. Moto G45 tidak. Suhunya tetap wajar bahkan setelah 4–5 jam nonstop.",
          "RAM 8GB juga cukup lapang untuk multitasking. Berpindah antara aplikasi Gojek dan Grab berlangsung mulus tanpa lag. Tidak ada cerita aplikasi crash di tengah-tengah terima orderan.",
        ],
      },
      {
        id: "fitur",
        heading: "Fitur yang Bikin Ojol Makin Produktif",
        body: [
          "Ini yang paling membedakan Moto G45 dari HP lain di kelasnya: pengaturan latar belakang yang fleksibel. Lewat menu My UX bawaan Motorola, kamu bisa mengontrol aplikasi mana yang boleh berjalan di background.",
          "Saya set agar hanya Gojek dan Grab yang aktif di latar belakang. Hasilnya? Baterai lebih hemat, HP lebih ringan, dan notifikasi orderan selalu masuk tanpa delay. Fitur sederhana, tapi dampaknya nyata di lapangan.",
          "Ditambah konektivitas 5G, sinyal internet lebih stabil dan notifikasi orderan masuk lebih cepat — artinya lebih banyak orderan yang bisa diterima sebelum kompetitor.",
        ],
      },
      {
        id: "baterai",
        heading: "Baterai: Cukup untuk 12 Jam Kerja",
        body: [
          "Kapasitas baterainya 5.000 mAh. Jujur, untuk ukuran pemakaian ojol full day, angka ini bukan yang paling besar. Tapi berkat chipset efisien dan pengaturan background yang ketat, baterai ini cukup bertahan 10–12 jam pemakaian aktif.",
          "Strateginya simpel: manfaatkan waktu tunggu orderan di restoran untuk cas sebentar. Dengan charger 20W TurboPower, dari 20% ke 70% hanya butuh sekitar 35–40 menit. Mindsetnya bukan soal berapa lama baterai tahan, tapi seberapa cepat bisa cas ulang saat ada kesempatan.",
        ],
      },
      {
        id: "kamera",
        heading: "Kamera: Lebih dari Cukup",
        body: [
          "Sebagai ojol, kamera bukan prioritas utama. Tapi sesekali perlu foto struk, bukti pengiriman, atau sekadar selfie. Kamera utama 50MP Moto G45 menghasilkan foto yang tajam di kondisi cahaya cukup.",
          "Kamera depan 16MP menghasilkan selfie yang jernih — cukup untuk kebutuhan profil aplikasi ojol dan komunikasi sehari-hari.",
        ],
      },
    ],
    shopeeUrl: "https://s.shopee.co.id/3qIHWt0Ade?share_channel_code=1",
    affiliateDisclosure:
      "Artikel ini mengandung link afiliasi. Jika kamu membeli melalui link di atas, TechPick.id mendapat komisi kecil tanpa biaya tambahan bagimu. Review ini ditulis berdasarkan pengalaman penggunaan nyata selama 2 tahun — bukan hasil endorse berbayar.",
  },
  // Tambah review baru di sini 👇
];

// ============================================================
// HELPERS
// ============================================================
export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getReviewBySlug(slug: string) {
  return reviews.find((r) => r.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}
