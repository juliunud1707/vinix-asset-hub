// ===============================================
// DATA PRODUK
// ===============================================
const PRODUCT_DATA = {
  "pitch-deck": {
    slug: "pitch-deck",
    categoryPath: "Presentasi",
    title: "Pitch Deck Investor Startup (25 Slide Premium)",
    price: "Rp 149.000",
    lifetime: "Lifetime",
    rating: "4.9",
    review: 120,
    sold: 500,
    badge: "Best Seller",

    platformName: "Canva",
    platformClass: "canva",

    heading: "Butuh presentasi yang memukau investor dalam hitungan menit?",
    p1: "Pitch Deck Investor Startup ini dirancang khusus oleh tim VINIX7 untuk membantu founder menyampaikan ide bisnis dengan jelas, profesional, dan meyakinkan.",
    p2: "Sangat cocok untuk presentasi pendanaan (Seed/Series A), kompetisi bisnis, atau pengenalan profil perusahaan.",
    note: "*File tersedia dalam format link Canva & PPTX yang bisa diunduh instan setelah pembayaran.",

    benefits: [
      "25+ Slide Layout Profesional",
      "Format Canva & PowerPoint (Editable)",
      "100% Elemen Bisa Diedit (Warna/Font)",
      "Bonus: 3 Template Instagram Story",
      "Lisensi Komersial (Untuk Bisnis)"
    ],

    usage: [
      "Klik tombol beli dan selesaikan pembayaran.",
      "Buka template di Canva atau PowerPoint.",
      "Edit teks, warna, dan gambar sesuai bisnis Anda.",
      "Export ke PDF atau presentasi langsung ke investor."
    ],

    reviews: [
      { name: "Andi F.", rating: 5, comment: "Desain profesional, langsung dipakai pitch ke investor." },
      { name: "Rina P.", rating: 5, comment: "Isi slide sudah tersusun rapi, tinggal sesuaikan konten." }
    ],

    thumbs: {
      cover: "assets/pitchdeck-cover.png",
      problem: "assets/pitchdeck-problem.png",
      solution: "assets/pitchdeck-solution.png",
      market: "assets/pitchdeck-market.png"
    }
  },

  "ig-food": {
    slug: "ig-food",
    categoryPath: "Media Sosial",
    title: "30 Template Instagram Bisnis Makanan Modern",
    price: "Rp 99.000",
    lifetime: "Lifetime",
    rating: "4.8",
    review: 86,
    sold: 300,
    badge: "Favorit Creator",

    platformName: "Canva",
    platformClass: "canva",

    heading: "Butuh konten Instagram makanan yang konsisten dan profesional?",
    p1: "Paket template ini berisi desain feed dan story yang siap pakai untuk promosi restoran, cafe, dan bisnis kuliner.",
    p2: "Semua elemen bisa diedit di Canva: ganti warna, foto, dan teks sesuai brand Anda.",
    note: "*File berupa link template Canva yang bisa digunakan berulang kali.",

    benefits: [
      "30+ desain feed & story",
      "Ukuran disesuaikan dengan standar Instagram",
      "Mudah diedit di Canva (tanpa skill desain)",
      "Style modern dan cocok untuk brand F&B",
      "Lisensi personal & bisnis"
    ],

    usage: [
      "Buka link template di Canva.",
      "Duplikat desain yang ingin dipakai.",
      "Ganti foto, warna, dan teks dengan konten brand Anda.",
      "Export ke JPG/PNG dan upload ke Instagram."
    ],

    reviews: [
      { name: "Sari M.", rating: 5, comment: "Tinggal ganti foto, cocok untuk resto kecil." }
    ],

    thumbs: {
      cover: "assets/igfood-cover.png",
      problem: "assets/igfood-problem.png",
      solution: "assets/igfood-solution.png",
      market: "assets/igfood-market.png"
    }
  },

  "company-profile": {
    slug: "company-profile",
    categoryPath: "Web Design",
    title: "Landing Page Kit: Company Profile Corporate",
    price: "Rp 129.000",
    lifetime: "Lifetime",
    rating: "4.7",
    review: 64,
    sold: 200,
    badge: "Rekomendasi",

    platformName: "Figma",
    platformClass: "figma",

    heading: "Ingin company profile yang terlihat profesional dan kredibel?",
    p1: "Template Company Profile Pack ini membantu Anda menyusun profil perusahaan dengan struktur konten yang rapi dan desain modern.",
    p2: "Cocok untuk corporate, agency, maupun UMKM yang ingin tampil meyakinkan di mata klien dan investor.",
    note: "*Tersedia dalam format Figma dan PowerPoint.",

    benefits: [
      "Struktur konten company profile lengkap",
      "Desain modern dan bersih",
      "Format Figma & PowerPoint (Editable)",
      "Mudah menyesuaikan warna sesuai brand",
      "Siap cetak atau kirim dalam bentuk PDF"
    ],

    usage: [
      "Buka file di Figma dan duplikat ke workspace Anda.",
      "Ganti logo, warna, dan teks perusahaan.",
      "Export ke PNG/PDF atau handoff ke developer."
    ],

    reviews: [
      { name: "Laras I.", rating: 5, comment: "Dipakai untuk company profile kantor, klien suka." }
    ],

    thumbs: {
      cover: "assets/company-cover.png",
      problem: "assets/company-problem.png",
      solution: "assets/company-solution.png",
      market: "assets/company-market.png"
    }
  },

  "ui-kit-ecommerce": {
    slug: "ui-kit-ecommerce",
    categoryPath: "UI / UX",
    title: "Mobile App UI Kit E-Commerce System",
    price: "Rp 199.000",
    lifetime: "Lifetime",
    rating: "5.0",
    review: 40,
    sold: 150,
    badge: "UI/UX Kit",

    platformName: "Figma",
    platformClass: "figma",

    heading: "Butuh UI kit e-commerce yang siap pakai untuk prototype aplikasi?",
    p1: "UI kit ini berisi puluhan screen penting untuk aplikasi e-commerce modern, dari onboarding, katalog, keranjang, hingga checkout.",
    p2: "Tinggal sesuaikan warna dan konten, sangat cocok untuk tugas kuliah, freelance, maupun startup yang ingin cepat validasi produk.",
    note: "*File tersedia dalam format Figma (auto layout).",

    benefits: [
      "30+ screen siap pakai",
      "Sistem grid & style guide",
      "Komponen reusable (button, card, nav)",
      "Mudah di-custom sesuai brand",
      "Cocok untuk presentasi ke klien / investor"
    ],

    usage: [
      "Import file Figma ke workspace Anda.",
      "Sesuaikan style guide dan warna brand.",
      "Duplikat screen yang diperlukan untuk flow aplikasi.",
      "Export ke prototype atau dev handoff."
    ],

    reviews: [
      { name: "Dwiki R.", rating: 5, comment: "Membantu banget untuk tugas kuliah UI/UX." }
    ],

    thumbs: {
      cover: "assets/uikit-cover.png",
      problem: "assets/uikit-problem.png",
      solution: "assets/uikit-solution.png",
      market: "assets/uikit-market.png"
    }
  },

  "ig-story-promo": {
    slug: "ig-story-promo",
    categoryPath: "Media Sosial",
    title: "Bundle Story Instagram Animasi (Sale Promo)",
    price: "Rp 79.000",
    lifetime: "Lifetime",
    rating: "4.8",
    review: 55,
    sold: 220,
    badge: "Flash Sale",

    platformName: "Canva",
    platformClass: "canva",

    heading: "Bikin story promo yang stand out tanpa ribet desain.",
    p1: "Bundle ini berisi template story animasi untuk berbagai jenis promo: flash sale, new arrival, dan limited offer.",
    p2: "Semua bisa diedit di Canva, tinggal ganti warna, teks, dan foto produk.",
    note: "*File berupa link template Canva, bisa dipakai berulang kali.",

    benefits: [
      "Puluhan layout story animasi",
      "Ukuran pas untuk Instagram Story",
      "Mudah diedit di Canva",
      "Cocok untuk UMKM & online shop",
      "Lisensi personal & bisnis"
    ],

    usage: [
      "Pilih template story yang sesuai promo.",
      "Edit teks dan foto produk di Canva.",
      "Export dan upload ke Instagram Story."
    ],

    reviews: [
      { name: "Nadia L.", rating: 5, comment: "Cocok buat promo harian, tinggal ganti teks." }
    ],

    thumbs: {
      cover: "assets/igstory-cover.png",
      problem: "assets/igstory-problem.png",
      solution: "assets/igstory-solution.png",
      market: "assets/igstory-market.png"
    }
  },

  "umkm-report": {
    slug: "umkm-report",
    categoryPath: "Dokumen",
    title: "Template Laporan Keuangan UMKM Otomatis",
    price: "Rp 49.000",
    lifetime: "Lifetime",
    rating: "4.7",
    review: 32,
    sold: 180,
    badge: "Tools Keuangan",

    platformName: "Word",
    platformClass: "word",

    heading: "Ingin laporan keuangan UMKM yang rapi tanpa pusing rumus?",
    p1: "Template ini membantu Anda menyusun laporan keuangan bulanan dan tahunan dengan format profesional.",
    p2: "Tinggal input data transaksi, laporan otomatis terupdate.",
    note: "*Format Word & Excel, bisa dimodifikasi sesuai kebutuhan bisnis.",

    benefits: [
      "Template laporan laba rugi",
      "Template arus kas sederhana",
      "Struktur file siap pakai untuk UMKM",
      "Bisa dicetak atau dikirim ke bank/investor",
      "Cocok untuk usaha kecil & menengah"
    ],

    usage: [
      "Buka template di Word/Excel.",
      "Isi data transaksi sesuai kolom yang tersedia.",
      "Laporan otomatis ter-update dari rumus yang sudah disiapkan."
    ],

    reviews: [
      { name: "Yusuf K.", rating: 4, comment: "Membantu banget buat laporan keuangan usaha kecil." }
    ],

    thumbs: {
      cover: "assets/umkm-cover.png",
      problem: "assets/umkm-problem.png",
      solution: "assets/umkm-solution.png",
      market: "assets/umkm-market.png"
    }
  }
};

// ===============================================
// HELPER
// ===============================================
function $(selector) {
  return document.querySelector(selector);
}
function byId(id) {
  return document.getElementById(id);
}

// ===============================================
// FILTER KATALOG (untuk halaman katalog)
// ===============================================
function initCatalogFilter() {
  const filterPills = document.querySelectorAll(".filter-pill");
  const productCards = document.querySelectorAll(".product-card");
  if (!filterPills.length || !productCards.length) return;

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const filter = pill.dataset.filter;
      productCards.forEach((card) => {
        const category = card.dataset.category;
        card.style.display =
          filter === "all" || category === filter ? "" : "none";
      });
    });
  });
}

// ===============================================
// DETAIL PRODUK
// ===============================================
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("product");
  if (!productId) return;

  const data = PRODUCT_DATA[productId];
  if (!data) return;

  // judul & harga
  if (byId("detail-title")) byId("detail-title").textContent = data.title;
  if (byId("detail-price")) {
    byId("detail-price").innerHTML =
      data.price +
      ' <span class="detail-lifetime">/ ' +
      data.lifetime +
      "</span>";
  }

  // rating & sold
  if (byId("detail-stars")) byId("detail-stars").textContent = "★★★★★";
  if (byId("detail-review"))
    byId("detail-review").textContent = `${data.rating} (${data.review} Review)`;
  if (byId("detail-sold"))
    byId("detail-sold").textContent = `Terjual ${data.sold}+`;
  if (byId("detail-badge")) byId("detail-badge").textContent = data.badge;

  // breadcrumb (cuma update teks kategori + judul terakhir)
  const bcCat = document.getElementById("detail-breadcrumb-category");
  const bcTitle = document.getElementById("detail-breadcrumb-title");
  if (bcCat) bcCat.textContent = data.categoryPath;
  if (bcTitle) bcTitle.textContent = data.title;

  // deskripsi
  if (byId("detail-heading")) byId("detail-heading").textContent = data.heading;
  if (byId("detail-paragraf-1"))
    byId("detail-paragraf-1").textContent = data.p1;
  if (byId("detail-paragraf-2"))
    byId("detail-paragraf-2").textContent = data.p2;
  if (byId("detail-note")) byId("detail-note").textContent = data.note;

  // badge jumlah review
  if (byId("detail-review-count"))
    byId("detail-review-count").textContent = data.review;

  // benefit list
  const list = byId("detail-benefit-list");
  if (list) {
    list.innerHTML = "";
    data.benefits.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      list.appendChild(li);
    });
  }

  // link WA
  if (byId("detail-wa-btn")) {
    byId("detail-wa-btn").href = data.waLink;
  }

  // platform label
  const platformNameEl = byId("detail-platform-name");
  const platformDotEl = byId("detail-platform-dot");
  if (platformNameEl) platformNameEl.textContent = data.platformName;
  if (platformDotEl) {
    platformDotEl.classList.remove("canva", "figma", "word");
    platformDotEl.classList.add(data.platformClass);
  }

  // isi Cara Penggunaan & Review
  populateUsageAndReviews(data);

  // gambar utama + tabs gambar
  initDetailThumbs(data);

  // tab Deskripsi / Cara Penggunaan / Review
  initDetailTabs();
}

function populateUsageAndReviews(data) {
  // Usage
  const usageList = byId("detail-usage-list");
  if (usageList && data.usage) {
    usageList.innerHTML = "";
    data.usage.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      usageList.appendChild(li);
    });
  }

  // Reviews
  const reviewList = byId("review-list");
  if (reviewList && data.reviews) {
    reviewList.innerHTML = "";
    data.reviews.forEach((r) => {
      const div = document.createElement("div");
      div.classList.add("review-item");
      div.innerHTML = `
        <p><strong>${r.name}</strong> — ★${r.rating}</p>
        <p>${r.comment}</p>
        <hr />
      `;
      reviewList.appendChild(div);
    });
  }
}

function initDetailThumbs(data) {
  const mainThumb = byId("detail-main-thumb");
  if (!mainThumb || !data.thumbs) return;

  // default cover
  if (data.thumbs.cover) {
    mainThumb.style.backgroundImage = `url('${data.thumbs.cover}')`;
    mainThumb.style.backgroundSize = "cover";
    mainThumb.style.backgroundPosition = "center";
  }

  const thumbTabs = document.querySelectorAll(".thumb-tab");
  if (!thumbTabs.length) return;

  thumbTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const key = btn.dataset.tab;
      const img = data.thumbs[key];
      if (img) {
        mainThumb.style.backgroundImage = `url('${img}')`;
      }
    });
  });
}

function initDetailTabs() {
  const tabs = document.querySelectorAll(".detail-tab");
  const deskripsiPanel = document.getElementById("detail-deskripsi");
  const usagePanel = document.getElementById("detail-usage");
  const reviewPanel = document.getElementById("detail-review-box");
  if (!tabs.length || !deskripsiPanel || !usagePanel || !reviewPanel) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const panel = tab.textContent.trim().startsWith("Deskripsi")
        ? "deskripsi"
        : tab.textContent.trim().startsWith("Cara")
        ? "usage"
        : "review";

      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      deskripsiPanel.style.display = panel === "deskripsi" ? "block" : "none";
      usagePanel.style.display = panel === "usage" ? "block" : "none";
      reviewPanel.style.display = panel === "review" ? "block" : "none";
    });
  });
}

// ===============================================
// INIT
// ===============================================
document.addEventListener("DOMContentLoaded", () => {
  initCatalogFilter();   // untuk halaman katalog
  initProductDetail();   // untuk halaman detail (kalau ada ?product=...)
});
