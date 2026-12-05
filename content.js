/*
  EDITABLE CONTENT
  ----------------
  Ubah semua informasi pribadi di file ini. Tidak perlu mengubah HTML.
  Teks dengan dua bahasa memakai objek { en: "...", id: "..." }.
  Kalau belum punya data, gunakan placeholder dan ganti nanti.
*/

const SITE = {
  availability: {
    show: true,
    text: { en: "Open to select projects", id: "Terbuka untuk proyek tertentu" }
  },

  capabilities: [
    {
      title: { en: "Business & Operations", id: "Bisnis & Operasional" },
      items: {
        en: ["Daily operational management", "Inventory and stock management", "Cash flow awareness", "Customer relationship management", "Business process improvement"],
        id: ["Manajemen operasional harian", "Pengelolaan inventaris dan stok", "Pemahaman arus kas", "Pengelolaan hubungan pelanggan", "Perbaikan proses bisnis"]
      }
    },
    {
      title: { en: "Digital Development", id: "Pengembangan Digital" },
      items: {
        en: ["HTML, CSS, JavaScript", "Responsive websites", "Landing pages", "Interactive digital products", "AI-assisted development workflows"],
        id: ["HTML, CSS, JavaScript", "Website responsif", "Landing page", "Produk digital interaktif", "Alur kerja pengembangan berbantuan AI"]
      }
    },
    {
      title: { en: "Administration", id: "Administrasi" },
      items: {
        en: ["Data entry", "Document management", "Administrative support", "Reporting and record keeping", "Basic spreadsheet management"],
        id: ["Entri data", "Pengelolaan dokumen", "Dukungan administrasi", "Pelaporan dan pencatatan", "Pengelolaan spreadsheet dasar"]
      }
    },
    {
      title: { en: "Creative & Communication", id: "Kreatif & Komunikasi" },
      items: {
        en: ["Graphic design", "Branding concepts", "Copywriting", "Social media content", "Digital communication"],
        id: ["Desain grafis", "Konsep branding", "Copywriting", "Konten media sosial", "Komunikasi digital"]
      }
    }
  ],

  // status: "personal" | "concept" | "professional"
  projects: [
    {
      title: "CV Studio",
      category: { en: "Digital Product / Web Development", id: "Produk Digital / Pengembangan Web" },
      description: {
        en: "A browser-based CV creation platform designed to simplify the process of building professional and ATS-friendly resumes.",
        id: "Platform pembuat CV berbasis browser yang dirancang untuk mempermudah penyusunan CV profesional dan ramah ATS."
      },
      role: { en: "Designer and developer", id: "Desainer dan pengembang" },
      tools: "HTML, CSS, JavaScript",
      status: { type: "personal", label: { en: "Personal Project", id: "Proyek Pribadi" } },
      image: "assets/images/project-1.svg",
      link: "" // isi dengan URL proyek, misalnya "https://cvstudio.example.com"
    },
    {
      title: { en: "Business Website", id: "Website Bisnis" },
      category: { en: "Web Development", id: "Pengembangan Web" },
      description: {
        en: "Website concepts and digital storefront solutions for small businesses, focusing on clear information architecture and customer conversion.",
        id: "Konsep website dan solusi etalase digital untuk usaha kecil, dengan fokus pada struktur informasi yang jelas dan konversi pelanggan."
      },
      role: { en: "Concept and front-end development", id: "Konsep dan pengembangan front-end" },
      tools: "HTML, CSS, JavaScript",
      status: { type: "concept", label: { en: "Concept Project", id: "Proyek Konsep" } },
      image: "assets/images/project-2.svg",
      link: ""
    },
    {
      title: { en: "Interactive Digital Experiences", id: "Pengalaman Digital Interaktif" },
      category: { en: "Creative Development", id: "Pengembangan Kreatif" },
      description: {
        en: "Custom interactive HTML experiences, including personalized digital gifts, animations, and lightweight browser-based games.",
        id: "Pengalaman HTML interaktif kustom, termasuk hadiah digital personal, animasi, dan game ringan berbasis browser."
      },
      role: { en: "Designer and developer", id: "Desainer dan pengembang" },
      tools: "HTML, CSS, JavaScript",
      status: { type: "personal", label: { en: "Personal Project", id: "Proyek Pribadi" } },
      image: "assets/images/project-3.svg",
      link: ""
    },
    {
      title: { en: "Business Operations", id: "Operasional Bisnis" },
      category: { en: "Business Management", id: "Manajemen Bisnis" },
      description: {
        en: "Practical experience in managing daily business operations, customer service, stock monitoring, and operational workflows.",
        id: "Pengalaman praktis mengelola operasional harian, layanan pelanggan, pemantauan stok, dan alur kerja operasional."
      },
      role: { en: "Operations", id: "Operasional" },
      tools: { en: "Stock sheets, POS, customer service", id: "Catatan stok, POS, layanan pelanggan" },
      status: { type: "professional", label: { en: "Professional Experience", id: "Pengalaman Profesional" } },
      image: "assets/images/project-4.svg",
      link: ""
    }
  ],

  // Tambah, ubah, atau hapus entri di sini. Urutan dari yang terbaru.
  experience: [
    {
      role: { en: "Barista / Service Operations", id: "Barista / Operasional Layanan" },
      period: { en: "Approximately two years", id: "Sekitar dua tahun" },
      summary: {
        en: "Customer service and hospitality across daily outlet operations.",
        id: "Layanan pelanggan dan hospitality dalam operasional outlet harian."
      },
      points: {
        en: ["Beverage preparation", "Customer service and order handling", "Daily outlet operations", "Stock preparation", "Maintaining cleanliness", "Supporting operational workflows"],
        id: ["Penyiapan minuman", "Layanan pelanggan dan penanganan pesanan", "Operasional outlet harian", "Persiapan stok", "Menjaga kebersihan", "Mendukung alur kerja operasional"]
      }
    },
    {
      role: { en: "Administrative Support", id: "Dukungan Administrasi" },
      period: { en: "Add dates", id: "Tambahkan periode" },
      summary: { en: "Document handling, record keeping, and reporting.", id: "Pengelolaan dokumen, pencatatan, dan pelaporan." },
      points: { en: [], id: [] }
    },
    {
      role: { en: "Independent Project Development", id: "Pengembangan Proyek Mandiri" },
      period: { en: "Ongoing", id: "Berjalan" },
      summary: { en: "Web tools, digital products, and creative builds.", id: "Alat web, produk digital, dan karya kreatif." },
      points: { en: [], id: [] }
    }
  ],

  services: [
    {
      title: { en: "Business Website Development", id: "Pembuatan Website Bisnis" },
      description: { en: "Clear, fast websites that explain what a business does and make it easy to get in touch.", id: "Website yang jelas dan cepat untuk menjelaskan apa yang dilakukan usaha dan memudahkan pelanggan menghubungi." }
    },
    {
      title: { en: "Landing Page Creation", id: "Pembuatan Landing Page" },
      description: { en: "Focused single pages built around one offer and one clear action.", id: "Halaman tunggal yang fokus pada satu penawaran dan satu tindakan yang jelas." }
    },
    {
      title: { en: "Custom HTML Templates", id: "Template HTML Kustom" },
      description: { en: "Reusable HTML templates adapted to your brand and content.", id: "Template HTML yang bisa dipakai ulang dan disesuaikan dengan brand serta konten Anda." }
    },
    {
      title: { en: "Digital Product Development", id: "Pengembangan Produk Digital" },
      description: { en: "Small browser-based tools and interactive products built for real use.", id: "Alat berbasis browser dan produk interaktif kecil yang dibuat untuk dipakai sungguhan." }
    },
    {
      title: { en: "Administrative Support", id: "Dukungan Administrasi" },
      description: { en: "Data entry, document organization, and spreadsheet work handled carefully.", id: "Entri data, pengorganisasian dokumen, dan pekerjaan spreadsheet yang dikerjakan dengan teliti." }
    },
    {
      title: { en: "Creative Content & Design", id: "Konten & Desain Kreatif" },
      description: { en: "Graphic design, copywriting, and social media content for small brands.", id: "Desain grafis, copywriting, dan konten media sosial untuk brand kecil." }
    }
  ],

  // Isi nomor dengan format internasional tanpa tanda plus, misalnya 6281234567890
  contact: {
    whatsappNumber: "620000000000",
    whatsappMessage: { en: "Hi Abraham, I'd like to discuss a project.", id: "Halo Abraham, saya ingin mendiskusikan sebuah proyek." },
    email: "mhjabraham@gmail.com",
    linkedin: "https://www.linkedin.com/in/your-profile",
    instagram: "https://www.instagram.com/your-handle",
    github: "https://github.com/your-username",
    telegramHandle: "@machixato",
    telegramUrl: "https://t.me/machixato",
    discordUsername: "@plastikamer"
  }
};
