(function () {
  "use strict";

  /* ---------- UI strings (EN / ID) ---------- */
  const UI = {
    en: {
      skip: "Skip to content", menu: "Menu",
      "nav.home": "Home", "nav.about": "About", "nav.capabilities": "Capabilities",
      "nav.works": "Works", "nav.experience": "Experience", "nav.services": "Services", "nav.contact": "Contact",
      "hero.sub": "Independent Professional.<br>Business-minded. Creative-driven. Solution-oriented.",
      "hero.intro": "An independent professional interested in building practical solutions, exploring business opportunities, and turning ideas into meaningful projects. I work across business operations, digital development, administration, and creative problem-solving.",
      "hero.cta1": "Explore My Work", "hero.cta2": "Let's Connect",
      "about.title": "A little about how I work.",
      "about.p1": "I'm someone who enjoys understanding how things work, identifying problems, and finding practical ways to solve them.",
      "about.p2": "My experience spans customer-facing operations, business management, administration, and independent digital projects.",
      "about.p3": "I value execution over empty promises, continuous learning over assumptions, and long-term relationships over short-term gains.",
      "about.f1": "Name", "about.f2": "Location", "about.f3": "Languages", "about.f4": "Background",
      "about.f4v": "Business Operations and Digital Projects", "about.f5": "Working approach",
      "about.f5v": "Independent, adaptable, detail-oriented",
      "cap.title": "Capabilities",
      "works.title": "Selected works", "works.note": "Concept projects are shown as concepts. Client names are not disclosed.",
      "work.role": "Role", "work.tools": "Tools", "work.status": "Status", "work.link": "Visit project",
      "exp.title": "Experience",
      "svc.title": "Services", "svc.note": "Pricing is discussed per project after a short conversation.",
      "svc.cta": "Make an inquiry",
      "app.title": "How I see work.",
      "app.p1": "I believe good work comes from understanding the problem before rushing toward a solution.",
      "app.p2": "I value clarity, consistency, honest communication, and the ability to execute.",
      "app.p3": "Not every idea deserves to become a business, but every good idea deserves to be examined properly.",
      "contact.title": "Have something worth building?",
      "contact.lead": "Whether it's a professional opportunity, a collaboration, or a project idea, I'm open to meaningful conversations.",
      "contact.copy": "Copy email", "contact.copied": "Email copied.", "contact.copyFail": "Could not copy. Email is shown above.",
      "contact.whatsapp": "WhatsApp", "contact.email": "Email", "contact.linkedin": "LinkedIn",
      "contact.instagram": "Instagram", "contact.github": "GitHub",
      "footer": "Built as a static site.", "backtop": "Back to top", "close": "Close",
      "period": "Period", "points.none": ""
    },
    id: {
      skip: "Lewati ke konten", menu: "Menu",
      "nav.home": "Beranda", "nav.about": "Tentang", "nav.capabilities": "Kemampuan",
      "nav.works": "Karya", "nav.experience": "Pengalaman", "nav.services": "Layanan", "nav.contact": "Kontak",
      "hero.sub": "Profesional Mandiri.<br>Berpikir bisnis. Didorong kreativitas. Berorientasi solusi.",
      "hero.intro": "Saya seorang profesional mandiri yang tertarik membangun solusi praktis, menjajaki peluang bisnis, dan mengubah ide menjadi proyek yang bermakna. Saya bekerja di bidang operasional bisnis, pengembangan digital, administrasi, dan pemecahan masalah secara kreatif.",
      "hero.cta1": "Lihat Karya Saya", "hero.cta2": "Mari Terhubung",
      "about.title": "Sedikit tentang cara saya bekerja.",
      "about.p1": "Saya senang memahami cara kerja sesuatu, mengenali masalah, lalu mencari cara praktis untuk menyelesaikannya.",
      "about.p2": "Pengalaman saya mencakup operasional layanan pelanggan, manajemen usaha, administrasi, dan proyek digital mandiri.",
      "about.p3": "Saya lebih menghargai eksekusi daripada janji kosong, belajar terus-menerus daripada berasumsi, dan hubungan jangka panjang daripada keuntungan sesaat.",
      "about.f1": "Nama", "about.f2": "Lokasi", "about.f3": "Bahasa", "about.f4": "Latar belakang",
      "about.f4v": "Operasional Bisnis dan Proyek Digital", "about.f5": "Pendekatan kerja",
      "about.f5v": "Mandiri, adaptif, teliti",
      "cap.title": "Kemampuan",
      "works.title": "Karya pilihan", "works.note": "Proyek konsep ditampilkan sebagai konsep. Nama klien tidak dipublikasikan.",
      "work.role": "Peran", "work.tools": "Alat", "work.status": "Status", "work.link": "Kunjungi proyek",
      "exp.title": "Pengalaman",
      "svc.title": "Layanan", "svc.note": "Harga dibahas per proyek setelah percakapan singkat.",
      "svc.cta": "Ajukan pertanyaan",
      "app.title": "Cara saya memandang pekerjaan.",
      "app.p1": "Saya percaya pekerjaan yang baik lahir dari memahami masalah sebelum terburu-buru mencari solusi.",
      "app.p2": "Saya menghargai kejelasan, konsistensi, komunikasi yang jujur, dan kemampuan untuk mengeksekusi.",
      "app.p3": "Tidak setiap ide layak menjadi bisnis, tetapi setiap ide yang baik layak dikaji dengan benar.",
      "contact.title": "Ada sesuatu yang layak dibangun?",
      "contact.lead": "Baik itu peluang profesional, kolaborasi, atau ide proyek, saya terbuka untuk percakapan yang bermakna.",
      "contact.copy": "Salin email", "contact.copied": "Email disalin.", "contact.copyFail": "Gagal menyalin. Email ada di atas.",
      "contact.whatsapp": "WhatsApp", "contact.email": "Email", "contact.linkedin": "LinkedIn",
      "contact.instagram": "Instagram", "contact.github": "GitHub",
      "footer": "Dibangun sebagai situs statis.", "backtop": "Kembali ke atas", "close": "Tutup",
      "period": "Periode", "points.none": ""
    }
  };

  // Teks tambahan untuk tampilan kosmik. Menimpa tombol hero dengan label baru.
  Object.assign(UI.en, {
    "hero.cta1": "Explore My Universe", "hero.cta2": "Establish Connection",
    "hero.lead": "Exploring ideas, building solutions, and creating meaningful experiences across business and technology.",
    "story.about": "Origin", "story.cap": "Constellation", "story.works": "Mission Archive",
    "story.exp": "Journey", "story.svc": "What I Offer", "story.contact": "Establish Connection"
  });
  Object.assign(UI.id, {
    "hero.cta1": "Jelajahi Semesta Saya", "hero.cta2": "Bangun Koneksi",
    "hero.lead": "Menjelajahi ide, membangun solusi, dan menciptakan pengalaman bermakna di bidang bisnis dan teknologi.",
    "story.about": "Asal Mula", "story.cap": "Konstelasi", "story.works": "Arsip Misi",
    "story.exp": "Perjalanan", "story.svc": "Yang Saya Tawarkan", "story.contact": "Bangun Koneksi"
  });

  // Teks kontak tambahan (Telegram, Discord, tombol salin).
  Object.assign(UI.en, {
    "contact.telegram": "Telegram", "contact.discord": "Discord",
    "contact.copyBtn": "Copy", "contact.copiedShort": "Copied", "contact.copyFailShort": "Failed"
  });
  Object.assign(UI.id, {
    "contact.telegram": "Telegram", "contact.discord": "Discord",
    "contact.copyBtn": "Salin", "contact.copiedShort": "Tersalin", "contact.copyFailShort": "Gagal"
  });

  let lang = "en";
  const t = (key) => (UI[lang][key] !== undefined ? UI[lang][key] : UI.en[key] || key);
  // Pilih teks sesuai bahasa. Kalau berupa string biasa, dikembalikan apa adanya.
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.en ?? "") : v);

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Render content from content.js ---------- */
  function renderCapabilities() {
    document.getElementById("capGrid").innerHTML = SITE.capabilities.map((c) => `
      <article class="cap">
        <h3>${esc(pick(c.title))}</h3>
        <ul>${pick(c.items).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function renderWorks() {
    document.getElementById("worksGrid").innerHTML = SITE.projects.map((p, i) => `
      <div class="work" data-index="${i}" role="button" tabindex="0" aria-haspopup="dialog">
        <div class="work-media"><img src="${esc(p.image)}" alt="" loading="lazy" width="800" height="500"></div>
        <div class="work-body">
          <p class="work-cat">${esc(pick(p.category))}</p>
          <h3>${esc(pick(p.title))}</h3>
          <p class="work-desc">${esc(pick(p.description))}</p>
          <span class="work-status">${esc(pick(p.status.label))}</span>
        </div>
      </div>`).join("");

    document.querySelectorAll(".work").forEach((card) => {
      const open = () => openProject(SITE.projects[card.dataset.index], card);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  function renderExperience() {
    document.getElementById("timeline").innerHTML = SITE.experience.map((e) => `
      <li class="tl-item">
        <div class="tl-head">
          <h3>${esc(pick(e.role))}</h3>
          <p class="muted">${esc(pick(e.period))}</p>
        </div>
        <div class="tl-body">
          <p>${esc(pick(e.summary))}</p>
          ${pick(e.points).length ? `<ul>${pick(e.points).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("");
  }

  function renderServices() {
    document.getElementById("servicesGrid").innerHTML = SITE.services.map((s) => `
      <article class="service">
        <h3>${esc(pick(s.title))}</h3>
        <p>${esc(pick(s.description))}</p>
        <a class="service-link" href="${waLink(pick(s.title))}" target="_blank" rel="noopener">${t("svc.cta")}</a>
      </article>`).join("");
  }

  // Ikon garis tipis, dekoratif (aria-hidden)
  const ICONS = {
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-12 7l-5 2 2-4a8 8 0 1 1 15-5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };

  function renderContact() {
    const c = SITE.contact;
    const rows = [
      { icon: "email", label: "contact.email", href: `mailto:${c.email}`, text: c.email, show: !!c.email },
      { icon: "link", label: "contact.whatsapp", href: waLink(), show: !!c.whatsappNumber },
      { icon: "telegram", label: "contact.telegram", href: c.telegramUrl, text: c.telegramHandle, show: !!c.telegramUrl },
      { icon: "link", label: "contact.linkedin", href: c.linkedin, show: !!c.linkedin },
      { icon: "link", label: "contact.instagram", href: c.instagram, show: !!c.instagram },
      { icon: "link", label: "contact.github", href: c.github, show: !!c.github }
    ].filter((r) => r.show);

    const linkRows = rows.map((r) => {
      const ext = /^https?:/.test(r.href) ? ' target="_blank" rel="noopener"' : "";
      return `<li><a href="${esc(r.href)}"${ext}>
        <span class="c-icon">${ICONS[r.icon]}</span>
        <span class="c-label">${t(r.label)}</span>
        <span class="c-value muted">${esc(r.text || "")}</span>
      </a></li>`;
    });

    // Discord: hanya username, dengan tombol salin (bukan tautan)
    if (c.discordUsername) {
      linkRows.push(`<li class="contact-row">
        <span class="c-icon">${ICONS.discord}</span>
        <span class="c-label">${t("contact.discord")}</span>
        <span class="c-value">${esc(c.discordUsername)}</span>
        <button type="button" class="copy-btn" data-copy="${esc(c.discordUsername)}" aria-label="${t("contact.copyBtn")} ${esc(c.discordUsername)}">${t("contact.copyBtn")}</button>
      </li>`);
    }

    document.getElementById("contactLinks").innerHTML = linkRows.join("");
    document.getElementById("waPrimary").href = waLink();
  }

  // Tautan WhatsApp dengan pesan awal. Argumen opsional dipakai untuk layanan tertentu.
  function waLink(serviceTitle) {
    const base = pick(SITE.contact.whatsappMessage);
    const msg = serviceTitle ? `${base} (${serviceTitle})` : base;
    return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function renderAvailability() {
    const wrap = document.querySelector(".availability");
    if (!SITE.availability.show) { wrap.hidden = true; return; }
    document.getElementById("availabilityText").textContent = pick(SITE.availability.text);
  }

  /* ---------- Language ---------- */
  function applyLang(newLang) {
    lang = newLang === "id" ? "id" : "en";
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key === "hero.sub") el.innerHTML = t(key);
      else el.textContent = t(key);
    });

    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    renderCapabilities();
    renderWorks();
    renderExperience();
    renderServices();
    renderContact();
    renderAvailability();

    try { localStorage.setItem("abraham-lang", lang); } catch (_) {}
  }

  /* ---------- Modal ---------- */
  let lastFocus = null;
  function openProject(p, trigger) {
    lastFocus = trigger;
    const m = document.getElementById("projectModal");
    document.getElementById("modalImg").src = p.image;
    document.getElementById("modalImg").alt = pick(p.title);
    document.getElementById("modalCat").textContent = pick(p.category);
    document.getElementById("modalTitle").textContent = pick(p.title);
    document.getElementById("modalDesc").textContent = pick(p.description);
    document.getElementById("modalRole").textContent = pick(p.role);
    document.getElementById("modalTools").textContent = pick(p.tools);
    document.getElementById("modalStatus").textContent = pick(p.status.label);

    const link = document.getElementById("modalLink");
    link.hidden = !p.link;
    link.href = p.link || "#";

    m.hidden = false;
    document.body.classList.add("no-scroll");
    m.querySelector(".modal-close").focus();
  }

  function closeProject() {
    const m = document.getElementById("projectModal");
    if (m.hidden) return;
    m.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- Navigation, menu, active section ---------- */
  function initNav() {
    const header = document.getElementById("siteHeader");
    const nav = document.getElementById("siteNav");
    const toggle = document.getElementById("menuToggle");

    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open);
    };

    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      setMenu(false);
      closeProject();
    });

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
      document.getElementById("backToTop").classList.toggle("visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Indikator section aktif
    const links = [...nav.querySelectorAll("a")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Reveal on scroll (respects reduced motion) ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Contact helpers ---------- */
  function initContact() {
    document.getElementById("copyEmail").addEventListener("click", async () => {
      const status = document.getElementById("copyStatus");
      try {
        await navigator.clipboard.writeText(SITE.contact.email);
        status.textContent = t("contact.copied");
      } catch (_) {
        status.textContent = t("contact.copyFail");
      }
      setTimeout(() => (status.textContent = ""), 3000);
    });

    // Delegasi: tombol salin pada baris Discord
    document.getElementById("contactLinks").addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = t("contact.copiedShort");
      } catch (_) {
        btn.textContent = t("contact.copyFailShort");
      }
      setTimeout(() => (btn.textContent = t("contact.copyBtn")), 2000);
    });
  }

  /* ---------- Init ---------- */
  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();

    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.addEventListener("click", () => applyLang(b.dataset.lang)));

    document.getElementById("backToTop").addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));

    document.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeProject));

    let saved = "en";
    try { saved = localStorage.getItem("abraham-lang") || "en"; } catch (_) {}

    applyLang(saved);
    initContact();
    initNav();
    initReveal();
    initCosmos();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
