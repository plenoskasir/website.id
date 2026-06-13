import { useState, useEffect } from "react";
import Head from "next/head";

// ─── DUMMY DATA ───────────────────────────────────────────────────────────────
const DUMMY_PAGES = [
  { id: 1, name: "Toko Jajan", slug: "toko-jajan", status: "published", template: "Toko Jajan", views: 1247, clicks: 89, wa: 34, updated: "2025-06-10", created: "2025-05-01", blocks: 6 },
  { id: 2, name: "Boss Sticker Kutoarjo", slug: "boss-sticker", status: "published", template: "Katalog Produk", views: 832, clicks: 45, wa: 21, updated: "2025-06-08", created: "2025-05-10", blocks: 5 },
  { id: 3, name: "Nayla Digital Store", slug: "nayla-digital", status: "draft", template: "Produk Digital", views: 0, clicks: 0, wa: 0, updated: "2025-06-11", created: "2025-06-01", blocks: 4 },
  { id: 4, name: "Katalog Percetakan Abunawas", slug: "percetakan-abunawas", status: "published", template: "Percetakan Modern", views: 2105, clicks: 134, wa: 67, updated: "2025-06-09", created: "2025-04-15", blocks: 8 },
  { id: 5, name: "MicroSkill Produk Digital", slug: "microskill", status: "draft", template: "Produk Digital", views: 0, clicks: 0, wa: 0, updated: "2025-06-11", created: "2025-06-05", blocks: 3 },
];

const DUMMY_PRODUCTS = [
  { id: 1, name: "Paket Jajan Hemat", price: 25000, category: "Makanan", status: true, desc: "Paket hemat isi 5 jenis jajanan pilihan.", img: "🍬" },
  { id: 2, name: "Jajanan Manis", price: 15000, category: "Makanan", status: true, desc: "Aneka jajanan manis tradisional.", img: "🍡" },
  { id: 3, name: "Jajanan Gurih", price: 18000, category: "Makanan", status: true, desc: "Camilan gurih renyah favorit.", img: "🥨" },
  { id: 4, name: "Paket Acara", price: 150000, category: "Paket", status: true, desc: "Paket lengkap untuk acara hajatan.", img: "🎉" },
  { id: 5, name: "Template Landing Page UMKM", price: 99000, category: "Digital", status: true, desc: "Template siap pakai untuk UMKM.", img: "📄" },
  { id: 6, name: "Undangan Digital Premium", price: 75000, category: "Digital", status: false, desc: "Undangan digital animasi premium.", img: "💌" },
  { id: 7, name: "Banner Promosi", price: 35000, category: "Desain", status: true, desc: "Banner promosi siap cetak.", img: "🖼️" },
  { id: 8, name: "Kartu Nama Custom", price: 45000, category: "Desain", status: true, desc: "Desain kartu nama profesional.", img: "🪪" },
];

const TEMPLATES = [
  { id: 1, name: "Mulai dari Kosong", desc: "Mulai tanpa template apapun.", icon: "⬜", badge: "Gratis", cat: "Umum" },
  { id: 2, name: "Product Launch", desc: "Landing page modern untuk peluncuran produk.", icon: "🚀", badge: "Gratis", cat: "Landing Page" },
  { id: 3, name: "SaaS Landing", desc: "Template clean untuk produk SaaS.", icon: "💻", badge: "Pro", cat: "Landing Page" },
  { id: 4, name: "Toko Jajan", desc: "Landing page menarik untuk toko jajanan.", icon: "🍬", badge: "Gratis", cat: "UMKM" },
  { id: 5, name: "Link Bio Creator", desc: "Halaman link bio ala kreator konten.", icon: "🔗", badge: "Gratis", cat: "Link Bio" },
  { id: 6, name: "Katalog Produk", desc: "Template grid produk yang bersih.", icon: "🛍️", badge: "Gratis", cat: "Katalog" },
  { id: 7, name: "Percetakan Modern", desc: "Halaman jasa percetakan profesional.", icon: "🖨️", badge: "Pro", cat: "UMKM" },
  { id: 8, name: "Portfolio Clean", desc: "Portfolio simpel dan elegan.", icon: "🎨", badge: "Gratis", cat: "Portofolio" },
  { id: 9, name: "Sekolah Profile", desc: "Profil sekolah lengkap dan informatif.", icon: "🏫", badge: "Gratis", cat: "Sekolah" },
  { id: 10, name: "Event Landing", desc: "Landing page hitung mundur event.", icon: "🎫", badge: "Pro", cat: "Event" },
];

const BLOCK_TYPES = [
  { id: "hero", name: "Hero Section", desc: "Judul besar + subjudul + tombol utama.", icon: "🦸", cat: "Konten" },
  { id: "navbar", name: "Navbar", desc: "Menu navigasi sticky di atas halaman.", icon: "📋", cat: "Konten" },
  { id: "text", name: "Teks", desc: "Paragraf teks biasa.", icon: "📝", cat: "Konten" },
  { id: "image", name: "Gambar", desc: "Upload atau masukkan URL gambar.", icon: "🖼️", cat: "Konten" },
  { id: "gallery", name: "Gallery", desc: "Grid gambar 2/3/4 kolom + lightbox.", icon: "🗃️", cat: "Konten" },
  { id: "cta", name: "Tombol CTA", desc: "Tombol link ke WhatsApp, checkout, dll.", icon: "🔘", cat: "Konten" },
  { id: "features", name: "Features", desc: "Grid keunggulan dengan icon + deskripsi.", icon: "⭐", cat: "Konten" },
  { id: "pricing", name: "Pricing", desc: "Kartu harga 2-3 tier + fitur list.", icon: "💰", cat: "Konten" },
  { id: "testimonial", name: "Testimonial", desc: "Quote pelanggan dengan rating bintang.", icon: "💬", cat: "Konten" },
  { id: "faq", name: "FAQ", desc: "Pertanyaan & jawaban dengan schema SEO.", icon: "❓", cat: "Konten" },
  { id: "stats", name: "Stats", desc: "Angka impresif seperti pengguna, order.", icon: "📊", cat: "Konten" },
  { id: "ctabanner", name: "CTA Banner", desc: "Banner ajakan di akhir halaman.", icon: "📣", cat: "Konten" },
  { id: "linklist", name: "Link List", desc: "Daftar link gaya Linktree.", icon: "🔗", cat: "Konten" },
  { id: "bio", name: "Profil / Bio", desc: "Foto, nama, bio, dan sosial media.", icon: "👤", cat: "Konten" },
  { id: "video", name: "Video", desc: "Embed YouTube, Vimeo, atau video URL.", icon: "🎬", cat: "Konten" },
  { id: "form", name: "Formulir", desc: "Form kontak / pendaftaran sederhana.", icon: "📨", cat: "Konten" },
  { id: "footer", name: "Footer", desc: "Kolom link, sosial media, copyright.", icon: "🔻", cat: "Konten" },
  { id: "spacer", name: "Spacer", desc: "Jarak kosong atau garis pemisah.", icon: "➖", cat: "Konten" },
  { id: "html", name: "HTML Bebas", desc: "Paste HTML visual sendiri.", icon: "💻", cat: "Lanjutan" },
];

const ANALYTICS = {
  views: [120, 210, 180, 310, 250, 400, 340],
  clicks: [14, 22, 18, 35, 28, 45, 38],
  days: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
  devices: { Mobile: 68, Desktop: 26, Tablet: 6 },
  sources: { Direct: 35, Instagram: 30, TikTok: 18, WhatsApp: 12, Google: 5 },
};

const PROMPT_CHIPS = [
  { label: "🍬 Toko Jajan", prompt: "Toko jajan tradisional bernama Mama Jajan, menjual aneka camilan, ada katalog produk, harga, dan order WhatsApp" },
  { label: "🖨️ Percetakan", prompt: "Jasa percetakan profesional bernama Print Abadi, layanan banner, brosur, kartu nama, undangan" },
  { label: "🔗 Link Bio", prompt: "Halaman link bio untuk kreator konten bernama Nayla Creator, link YouTube, Instagram, TikTok, toko digital" },
  { label: "💻 Produk Digital", prompt: "Toko produk digital bernama MicroSkill, menjual template Canva, ebook, dan mini course" },
  { label: "🏫 Sekolah", prompt: "Website profil sekolah SD Negeri Maju Bersama, visi misi, keunggulan, ekskul, prestasi, kontak" },
  { label: "🎨 Portofolio", prompt: "Portfolio desainer grafis bernama Budi Creative, karya, layanan, testimoni, kontak" },
  { label: "🍕 Restoran", prompt: "Restoran Warung Nusantara, menu makanan, promo, jam buka, lokasi, pesan WhatsApp" },
  { label: "🎉 Event", prompt: "Event organizer Pesta Sukses, paket acara, galeri, testimoni, form inquiry" },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────
const slugify = (s) => s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
const fmtNum = (n) => n >= 1000 ? (n / 1000).toFixed(1) + "k" : String(n);
const fmtRp = (n) => "Rp " + Number(n).toLocaleString("id");

// ─── TOAST HOOK ───────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const show = (msg, type = "success") => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3200);
  };
  return { toasts, show };
}

// ─── BAR CHART ────────────────────────────────────────────────────────────────
function BarChart({ data, labels, color = "#2563eb", height = 80 }) {
  const max = Math.max(...data, 1);
  return (
    <svg viewBox={`0 0 ${data.length * 40} ${height + 20}`} style={{ width: "100%", overflow: "visible" }}>
      {data.map((v, i) => {
        const bh = (v / max) * height;
        return (
          <g key={i}>
            <rect x={i * 40 + 4} y={height - bh} width={32} height={bh} rx={4} fill={color} opacity={0.85} />
            <text x={i * 40 + 20} y={height + 14} textAnchor="middle" fontSize={10} fill="#9ca3af">{labels[i]}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = { published: ["#dcfce7", "#16a34a", "Published"], draft: ["#fef9c3", "#a16207", "Draft"], archived: ["#f3f4f6", "#6b7280", "Arsip"] };
  const [bg, color, label] = map[status] || ["#f3f4f6", "#6b7280", status];
  return <span style={{ background: bg, color, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{label}</span>;
}

function EmptyState({ icon, title, desc, action, onClick }) {
  return (
    <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontWeight: 600, fontSize: 16, color: "#374151", marginBottom: 6 }}>{title}</div>
      <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 20 }}>{desc}</p>
      {action && <button className="sb-btn sb-btn-primary" onClick={onClick}>{action}</button>}
    </div>
  );
}

function Toast({ toasts }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{ background: t.type === "error" ? "#ef4444" : "#111827", color: "#fff", padding: "12px 18px", borderRadius: 10, fontSize: 14, fontWeight: 500, boxShadow: "0 4px 16px rgba(0,0,0,.2)", animation: "slideIn .2s ease", display: "flex", alignItems: "center", gap: 8 }}>
          <span>{t.type === "error" ? "❌" : "✅"}</span> {t.msg}
        </div>
      ))}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SkyBuilder() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState("dashboard");
  const [pages, setPages] = useState(DUMMY_PAGES);
  const [products, setProducts] = useState(DUMMY_PRODUCTS);
  const [editorPage, setEditorPage] = useState(null);
  const [wizardOpen, setWizardOpen] = useState(false);
  const { toasts, show: toast } = useToast();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const openEditor = (page) => { setEditorPage(page); setView("editor"); };

  const NAV = [
    ["dashboard", "📊", "Dashboard"],
    ["pages", "📄", "Halaman Saya"],
    ["templates", "🎨", "Template"],
    ["skycode", "⚡", "Sky Code Studio"],
    ["products", "🛍️", "Produk / Katalog"],
    ["analytics", "📈", "Analytics"],
    ["settings", "⚙️", "Pengaturan"],
    ["admin", "🛡️", "Admin"],
  ];

  return (
    <>
      <Head>
        <title>Sky Builder — Platform Website Builder</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <style>{`
        .sb-btn { padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; transition: all .15s; font-family: inherit; display: inline-flex; align-items: center; gap: 6px; }
        .sb-btn-primary { background: #2563eb; color: #fff; }
        .sb-btn-primary:hover { background: #1d4ed8; }
        .sb-btn-primary:disabled { background: #93c5fd; cursor: not-allowed; }
        .sb-btn-secondary { background: #f1f5f9; color: #374151; }
        .sb-btn-secondary:hover { background: #e2e8f0; }
        .sb-btn-danger { background: #fee2e2; color: #dc2626; }
        .sb-btn-ghost { background: transparent; border: 1px solid #e5e7eb; color: #6b7280; }
        .sb-btn-ghost:hover { background: #f9fafb; }
        .sb-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.25rem; box-shadow: 0 1px 3px rgba(0,0,0,.04); }
        .sb-input { width: 100%; padding: 9px 12px; border: 1.5px solid #e5e7eb; border-radius: 8px; font-size: 14px; outline: none; background: #fff; color: #111827; transition: border .15s; font-family: inherit; }
        .sb-input:focus { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,.1); }
        textarea.sb-input { resize: vertical; line-height: 1.6; }
        .sb-nav-item { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-size: 14px; color: #6b7280; transition: all .15s; border: none; background: none; width: 100%; text-align: left; font-family: inherit; }
        .sb-nav-item:hover { background: #f1f5f9; color: #111827; }
        .sb-nav-item.active { background: #eff6ff; color: #2563eb; font-weight: 600; }
        .sb-label { font-size: 11px; font-weight: 600; color: #9ca3af; text-transform: uppercase; letter-spacing: .06em; display: block; margin-bottom: 5px; }
        .sb-section-title { font-size: 10px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: .08em; padding: 0 8px; margin-bottom: 4px; }
        .loading-bar { height: 3px; background: linear-gradient(90deg,#2563eb,#0ea5e9,#2563eb); background-size: 200%; animation: shimmer 1.5s infinite; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "#f8fafc" }}>
        {/* SIDEBAR */}
        {view !== "editor" && (
          <aside style={{ width: 220, background: "#fff", borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", padding: "1rem .75rem", overflowY: "auto", flexShrink: 0 }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 8px 20px" }}>
              <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#2563eb,#0ea5e9)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>☁️</div>
              <span style={{ fontWeight: 800, fontSize: 16 }}>Sky Builder</span>
            </div>

            {/* New Page Button */}
            <button className="sb-btn sb-btn-primary" style={{ width: "100%", marginBottom: 16, justifyContent: "center" }} onClick={() => setWizardOpen(true)}>
              + Buat Halaman
            </button>

            <div className="sb-section-title">Menu Utama</div>
            {NAV.slice(0, 7).map(([v, ic, lb]) => (
              <button key={v} className={`sb-nav-item ${view === v ? "active" : ""}`} onClick={() => setView(v)}>
                <span>{ic}</span> {lb}
              </button>
            ))}

            <div className="sb-section-title" style={{ marginTop: 16 }}>Admin</div>
            <button className={`sb-nav-item ${view === "admin" ? "active" : ""}`} onClick={() => setView("admin")}>
              <span>🛡️</span> Admin Panel
            </button>

            {/* User */}
            <div style={{ marginTop: "auto", padding: "12px 8px", borderTop: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>U</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>User Demo</div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>✨ Paket Pro</div>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* MAIN */}
        <main style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {view === "dashboard" && <DashboardView pages={pages} onNew={() => setWizardOpen(true)} onEdit={openEditor} toast={toast} />}
          {view === "pages" && <PagesView pages={pages} setPages={setPages} onEdit={openEditor} toast={toast} onNew={() => setWizardOpen(true)} />}
          {view === "templates" && <TemplatesView toast={toast} />}
          {view === "skycode" && <SkyCodeView toast={toast} />}
          {view === "products" && <ProductsView products={products} setProducts={setProducts} toast={toast} />}
          {view === "analytics" && <AnalyticsView pages={pages} />}
          {view === "settings" && <SettingsView toast={toast} />}
          {view === "admin" && <AdminView />}
          {view === "editor" && editorPage && <EditorView page={editorPage} onBack={() => setView("pages")} toast={toast} />}
        </main>
      </div>

      {wizardOpen && (
        <CreateWizard
          onClose={() => setWizardOpen(false)}
          onCreate={(p) => {
            const newPage = { ...p, id: Date.now(), views: 0, clicks: 0, wa: 0, updated: new Date().toISOString().slice(0, 10), created: new Date().toISOString().slice(0, 10), blocks: 0 };
            setPages(prev => [newPage, ...prev]);
            setWizardOpen(false);
            toast("Halaman berhasil dibuat!");
            openEditor(newPage);
          }}
        />
      )}

      <Toast toasts={toasts} />
    </>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardView({ pages, onNew, onEdit, toast }) {
  const pub = pages.filter(p => p.status === "published");
  const draft = pages.filter(p => p.status === "draft");
  const totalViews = pages.reduce((s, p) => s + p.views, 0);
  const totalClicks = pages.reduce((s, p) => s + p.clicks, 0);
  const totalWa = pages.reduce((s, p) => s + p.wa, 0);

  const stats = [
    ["📄", "Total Halaman", pages.length, "#eff6ff", "#2563eb"],
    ["✅", "Published", pub.length, "#dcfce7", "#16a34a"],
    ["📝", "Draft", draft.length, "#fef9c3", "#a16207"],
    ["👁️", "Total Views", fmtNum(totalViews), "#f0f9ff", "#0ea5e9"],
    ["🔘", "Klik CTA", fmtNum(totalClicks), "#fdf4ff", "#9333ea"],
    ["💬", "Klik WA", fmtNum(totalWa), "#f0fdf4", "#22c55e"],
  ];

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>Dashboard</h1>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 2 }}>Selamat datang kembali! 👋</p>
        </div>
        <button className="sb-btn sb-btn-primary" onClick={onNew}>+ Buat Halaman</button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 20 }}>
        {stats.map(([ic, lb, val, bg, color]) => (
          <div key={lb} className="sb-card" style={{ animation: "fadeIn .3s ease" }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>{ic}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color }}>{val}</div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{lb}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="sb-card" style={{ marginBottom: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>⚡ Aksi Cepat</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[["+ Buat Halaman", "sb-btn-primary", onNew], ["🛍️ Tambah Produk", "sb-btn-secondary", () => {}], ["📈 Analytics", "sb-btn-secondary", () => {}], ["🎨 Template", "sb-btn-secondary", () => {}]].map(([lb, cls, fn]) => (
            <button key={lb} className={`sb-btn ${cls}`} onClick={fn}>{lb}</button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>👁️ Views 7 Hari</div>
          <BarChart data={ANALYTICS.views} labels={ANALYTICS.days} color="#2563eb" />
        </div>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>🔘 Klik CTA 7 Hari</div>
          <BarChart data={ANALYTICS.clicks} labels={ANALYTICS.days} color="#f59e0b" />
        </div>
      </div>

      {/* Recent Pages */}
      <div className="sb-card">
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>📄 Halaman Terbaru</div>
        {pages.length === 0 ? (
          <EmptyState icon="📄" title="Belum ada halaman" desc="Buat halaman pertamamu sekarang." action="+ Buat Halaman" onClick={onNew} />
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                  {["Nama", "Slug", "Status", "Views", "Klik", "Update", "Aksi"].map(h => (
                    <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: "#9ca3af", fontWeight: 600, fontSize: 11, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pages.slice(0, 5).map(p => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                    <td style={{ padding: "10px 12px", fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: "10px 12px", color: "#6b7280", fontSize: 12 }}>/{p.slug}</td>
                    <td style={{ padding: "10px 12px" }}><StatusBadge status={p.status} /></td>
                    <td style={{ padding: "10px 12px" }}>{fmtNum(p.views)}</td>
                    <td style={{ padding: "10px 12px" }}>{fmtNum(p.clicks)}</td>
                    <td style={{ padding: "10px 12px", color: "#9ca3af", fontSize: 12 }}>{p.updated}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button className="sb-btn sb-btn-primary" style={{ fontSize: 11, padding: "4px 10px" }} onClick={() => onEdit(p)}>Edit</button>
                        <button className="sb-btn sb-btn-ghost" style={{ fontSize: 11, padding: "4px 8px" }} onClick={() => { navigator.clipboard.writeText(`https://skybuilder.id/${p.slug}`); }}>🔗</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PAGES VIEW ───────────────────────────────────────────────────────────────
function PagesView({ pages, setPages, onEdit, toast, onNew }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = pages.filter(p => {
    const ms = p.name.toLowerCase().includes(search.toLowerCase()) || p.slug.includes(search.toLowerCase());
    const mf = filter === "all" || p.status === filter;
    return ms && mf;
  });

  const copyLink = (slug) => { navigator.clipboard.writeText(`https://skybuilder.id/${slug}`); toast("Link berhasil disalin."); };
  const deletePage = (id) => { setPages(prev => prev.filter(p => p.id !== id)); toast("Halaman berhasil dihapus."); };
  const duplicatePage = (page) => { setPages(prev => [{ ...page, id: Date.now(), name: page.name + " (Salinan)", status: "draft", views: 0, clicks: 0, wa: 0 }, ...prev]); toast("Halaman berhasil diduplikasi."); };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Halaman Saya</h1>
        <button className="sb-btn sb-btn-primary" onClick={onNew}>+ Buat Halaman</button>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <input className="sb-input" style={{ maxWidth: 280 }} placeholder="🔍 Cari halaman..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: 6 }}>
          {[["all", "Semua"], ["published", "Published"], ["draft", "Draft"], ["archived", "Arsip"]].map(([v, lb]) => (
            <button key={v} className={`sb-btn ${filter === v ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 12, padding: "6px 12px" }} onClick={() => setFilter(v)}>{lb}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="📄" title="Belum ada halaman" desc="Buat halaman pertamamu sekarang." action="+ Buat Halaman" onClick={onNew} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(p => (
            <div key={p.id} className="sb-card" style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{p.name}</span>
                  <StatusBadge status={p.status} />
                </div>
                <div style={{ color: "#9ca3af", fontSize: 12 }}>
                  skybuilder.id/{p.slug} &nbsp;·&nbsp; {p.template} &nbsp;·&nbsp; {fmtNum(p.views)} views &nbsp;·&nbsp; {fmtNum(p.clicks)} klik &nbsp;·&nbsp; {p.updated}
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                <button className="sb-btn sb-btn-primary" style={{ fontSize: 12, padding: "5px 12px" }} onClick={() => onEdit(p)}>✏️ Edit</button>
                <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12, padding: "5px 10px" }} onClick={() => copyLink(p.slug)} title="Copy Link">🔗</button>
                <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12, padding: "5px 10px" }} onClick={() => duplicatePage(p)} title="Duplikasi">📋</button>
                <button className="sb-btn sb-btn-danger" style={{ fontSize: 12, padding: "5px 10px" }} onClick={() => deletePage(p.id)} title="Hapus">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── TEMPLATES VIEW ───────────────────────────────────────────────────────────
function TemplatesView({ toast }) {
  const [cat, setCat] = useState("Semua");
  const cats = ["Semua", ...new Set(TEMPLATES.map(t => t.cat))];
  const filtered = cat === "Semua" ? TEMPLATES : TEMPLATES.filter(t => t.cat === cat);

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Template</h1>
      <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 20 }}>Pilih template untuk memulai halaman baru.</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
        {cats.map(c => <button key={c} className={`sb-btn ${cat === c ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 12, padding: "5px 12px" }} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {filtered.length === 0 ? (
        <EmptyState icon="🎨" title="Template kosong" desc="Template belum tersedia untuk kategori ini." />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
          {filtered.map(t => (
            <div key={t.id} className="sb-card" style={{ cursor: "pointer", transition: "transform .15s,box-shadow .15s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ fontSize: 36, textAlign: "center", background: "#f8fafc", borderRadius: 10, padding: "1rem", marginBottom: 12 }}>{t.icon}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</span>
                <span style={{ background: t.badge === "Pro" ? "#dbeafe" : "#dcfce7", color: t.badge === "Pro" ? "#1d4ed8" : "#16a34a", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>{t.badge}</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 14 }}>{t.desc}</p>
              <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => toast("Template berhasil digunakan.")}>Gunakan</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── SKY CODE STUDIO ──────────────────────────────────────────────────────────
function SkyCodeView({ toast }) {
  const [prompt, setPrompt] = useState("");
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState(null);
  const [device, setDevice] = useState("desktop");
  const [tab, setTab] = useState("preview");

  const deviceWidth = { desktop: "100%", tablet: "768px", mobile: "390px" };

  const generate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true); setError(""); setHtml(""); setMeta(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Gagal generate."); return; }
      setHtml(data.html);
      setMeta(data.meta);
      setTab("preview");
      toast("Website berhasil di-generate!");
    } catch { setError("Koneksi gagal. Periksa internet."); }
    finally { setLoading(false); }
  };

  const copyAll = () => { navigator.clipboard.writeText(html); toast("Full code berhasil disalin."); };
  const exportHtml = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    a.download = "sky-builder-page.html"; a.click();
    toast("File HTML berhasil diunduh.");
  };

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {loading && <div className="loading-bar" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999 }} />}

      {/* Left */}
      <div style={{ width: 360, background: "#fff", borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid #f1f5f9", background: "linear-gradient(135deg,#eff6ff,#fff)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#2563eb,#0ea5e9)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Sky Code Studio</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Powered by Gemini AI · GRATIS</div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Chips */}
          <div>
            <label className="sb-label">Prompt Cepat</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {PROMPT_CHIPS.map(c => (
                <button key={c.label} onClick={() => setPrompt(c.prompt)} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, cursor: "pointer", border: "1.5px solid #e5e7eb", background: "#fff", color: "#374151", transition: "all .15s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#2563eb"; e.currentTarget.style.color = "#2563eb"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.color = "#374151"; }}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <label className="sb-label">Deskripsi Website</label>
              <span style={{ fontSize: 11, color: "#9ca3af" }}>{prompt.length}/500</span>
            </div>
            <textarea className="sb-input" rows={6} value={prompt} onChange={e => setPrompt(e.target.value.slice(0, 500))}
              onKeyDown={e => { if (e.key === "Enter" && e.ctrlKey) generate(); }}
              placeholder={"Contoh: Buat landing page untuk toko kue Dapur Cantik, ada katalog produk, harga, cara order WhatsApp, dan testimoni.\n\nCtrl+Enter untuk generate"}
            />
          </div>

          <button className="sb-btn sb-btn-primary" onClick={generate} disabled={loading || !prompt.trim()} style={{ width: "100%", justifyContent: "center", padding: "11px", fontSize: 14 }}>
            {loading ? "⏳ Generating..." : "🚀 Generate Website"}
          </button>

          {error && <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#dc2626" }}>❌ {error}</div>}

          {meta && (
            <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10, padding: "12px 14px", animation: "fadeIn .3s" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#16a34a", marginBottom: 8 }}>✅ Generate Berhasil!</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[["Model", meta.model], ["Input token", meta.inputTokens?.toLocaleString()], ["Output token", meta.outputTokens?.toLocaleString()], ["Biaya", meta.estimatedCost || "GRATIS 🎉"], ["Hari ini", `${meta.usageToday}/${meta.limitPerDay}x`]].map(([k, v]) => (
                  <div key={k}><div style={{ fontSize: 10, color: "#6b7280" }}>{k}</div><div style={{ fontSize: 12, fontWeight: 600 }}>{v}</div></div>
                ))}
              </div>
            </div>
          )}

          {html && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", gap: 6 }}>
                <button className="sb-btn sb-btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={copyAll}>📋 Copy HTML</button>
                <button className="sb-btn sb-btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 12 }} onClick={exportHtml}>⬇ Export</button>
              </div>
              <button className="sb-btn sb-btn-ghost" style={{ width: "100%", justifyContent: "center", fontSize: 12 }} onClick={() => { setHtml(""); setMeta(null); setPrompt(""); }}>🔄 Reset</button>
            </div>
          )}

          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 8, padding: "10px 12px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#92400e", marginBottom: 4 }}>💡 Tips prompt bagus:</div>
            <ul style={{ fontSize: 11, color: "#78350f", lineHeight: 1.8, paddingLeft: 14 }}>
              <li>Sebutkan nama bisnis spesifik</li>
              <li>Jelaskan produk/layanan yang dijual</li>
              <li>Sebutkan fitur yang diinginkan</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right - Preview */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 16px", height: 48, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 4 }}>
            {[["preview", "👁️ Preview"], ["code", "💻 Kode HTML"]].map(([v, lb]) => (
              <button key={v} onClick={() => setTab(v)} style={{ padding: "5px 12px", borderRadius: 6, fontSize: 13, fontWeight: tab === v ? 600 : 400, background: tab === v ? "#eff6ff" : "transparent", color: tab === v ? "#2563eb" : "#6b7280", border: tab === v ? "1.5px solid #bfdbfe" : "1.5px solid transparent", cursor: "pointer" }}>{lb}</button>
            ))}
          </div>
          {html && tab === "preview" && (
            <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
              {[["desktop", "🖥️ Desktop"], ["tablet", "📱 Tablet"], ["mobile", "📱 Mobile"]].map(([d, lb]) => (
                <button key={d} onClick={() => setDevice(d)} style={{ padding: "4px 10px", borderRadius: 6, fontSize: 11, background: device === d ? "#2563eb" : "#f1f5f9", color: device === d ? "#fff" : "#6b7280", border: "none", cursor: "pointer" }}>{lb}</button>
              ))}
            </div>
          )}
        </div>

        <div style={{ flex: 1, overflow: "auto", background: "#f1f5f9", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: html ? 24 : 0 }}>
          {!html && !loading && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 12, color: "#9ca3af", textAlign: "center", padding: "2rem" }}>
              <div style={{ fontSize: 60 }}>⚡</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#374151" }}>Sky Code Studio</div>
              <p style={{ fontSize: 14, maxWidth: 340, lineHeight: 1.7 }}>Tulis deskripsi bisnis kamu, klik Generate, dan website langsung jadi dalam hitungan detik pakai AI.</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
                {["🚀 Generate cepat", "🎨 Desain profesional", "📱 Mobile responsive", "🎉 Gratis"].map(f => (
                  <span key={f} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>{f}</span>
                ))}
              </div>
            </div>
          )}
          {loading && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 12 }}>
              <div style={{ fontSize: 48, animation: "pulse 1s infinite" }}>🤖</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#374151" }}>AI sedang menulis kode...</div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>Biasanya selesai dalam 5-15 detik</div>
            </div>
          )}
          {html && tab === "preview" && (
            <div style={{ width: deviceWidth[device], transition: "width .3s", background: "#fff", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,.12)", overflow: "hidden" }}>
              <div style={{ background: "#f3f4f6", padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 5 }}>
                  {["#ef4444", "#f59e0b", "#22c55e"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
                </div>
                <div style={{ flex: 1, background: "#fff", borderRadius: 6, padding: "3px 10px", fontSize: 11, color: "#9ca3af" }}>skybuilder.id/halaman-saya</div>
              </div>
              <iframe title="Preview" srcDoc={html} sandbox="allow-scripts allow-same-origin" style={{ width: "100%", height: "80vh", border: "none", display: "block" }} />
            </div>
          )}
          {html && tab === "code" && (
            <div style={{ width: "100%", height: "100%", background: "#0f172a", overflow: "auto", padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ color: "#64748b", fontSize: 12 }}>index.html · {(html.length / 1024).toFixed(1)} KB</span>
                <button className="sb-btn" style={{ fontSize: 11, padding: "4px 10px", background: "#1e293b", color: "#94a3b8", border: "1px solid #334155" }} onClick={copyAll}>Copy</button>
              </div>
              <pre style={{ color: "#e2e8f0", fontSize: 12, lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{html}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCTS VIEW ────────────────────────────────────────────────────────────
function ProductsView({ products, setProducts, toast }) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", category: "", desc: "", status: true });

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const addProduct = () => {
    if (!form.name.trim()) return;
    setProducts(prev => [{ ...form, id: Date.now(), img: "📦", price: Number(form.price) }, ...prev]);
    setForm({ name: "", price: "", category: "", desc: "", status: true });
    setShowForm(false);
    toast("Produk berhasil ditambahkan.");
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Produk / Katalog</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12 }}>⬆ Import</button>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12 }}>⬇ Export</button>
          <button className="sb-btn sb-btn-primary" onClick={() => setShowForm(true)}>+ Tambah Produk</button>
        </div>
      </div>

      <input className="sb-input" style={{ maxWidth: 300, marginBottom: 16 }} placeholder="🔍 Cari produk..." value={search} onChange={e => setSearch(e.target.value)} />

      {showForm && (
        <div className="sb-card" style={{ marginBottom: 16, borderColor: "#2563eb", borderWidth: 2 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14 }}>Tambah Produk Baru</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
            {[["Nama Produk", "name", "text", "Nama produk"], ["Harga (Rp)", "price", "number", "50000"], ["Kategori", "category", "text", "Makanan, Digital..."], ["Deskripsi", "desc", "text", "Deskripsi singkat"]].map(([lb, k, t, ph]) => (
              <div key={k}>
                <label className="sb-label">{lb}</label>
                <input className="sb-input" type={t} placeholder={ph} value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="sb-btn sb-btn-primary" onClick={addProduct}>Simpan Produk</button>
            <button className="sb-btn sb-btn-secondary" onClick={() => setShowForm(false)}>Batal</button>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState icon="📦" title="Belum ada produk" desc="Tambahkan produk pertama ke katalogmu." action="+ Tambah Produk" onClick={() => setShowForm(true)} />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12 }}>
          {filtered.map(p => (
            <div key={p.id} className="sb-card">
              <div style={{ fontSize: 40, marginBottom: 10 }}>{p.img}</div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{p.name}</div>
              <div style={{ color: "#2563eb", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{fmtRp(p.price)}</div>
              <div style={{ color: "#6b7280", fontSize: 12, marginBottom: 10 }}>{p.desc}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ background: p.status ? "#dcfce7" : "#f3f4f6", color: p.status ? "#16a34a" : "#6b7280", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{p.status ? "Aktif" : "Nonaktif"}</span>
                <div style={{ display: "flex", gap: 4 }}>
                  <button className="sb-btn sb-btn-ghost" style={{ fontSize: 11, padding: "3px 8px" }}>✏️</button>
                  <button className="sb-btn sb-btn-danger" style={{ fontSize: 11, padding: "3px 8px" }} onClick={() => { setProducts(prev => prev.filter(x => x.id !== p.id)); toast("Produk berhasil dihapus."); }}>🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── ANALYTICS VIEW ───────────────────────────────────────────────────────────
function AnalyticsView({ pages }) {
  const totalViews = pages.reduce((s, p) => s + p.views, 0);
  const totalClicks = pages.reduce((s, p) => s + p.clicks, 0);
  const totalWa = pages.reduce((s, p) => s + p.wa, 0);

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Analytics</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 20 }}>
        {[["👁️", "Total Views", fmtNum(totalViews), "#eff6ff", "#2563eb"], ["🔘", "Klik CTA", fmtNum(totalClicks), "#fdf4ff", "#9333ea"], ["💬", "Klik WA", fmtNum(totalWa), "#f0fdf4", "#22c55e"], ["👤", "Pengunjung Unik", fmtNum(Math.round(totalViews * .7)), "#fff7ed", "#ea580c"]].map(([ic, lb, v, bg, color]) => (
          <div key={lb} className="sb-card">
            <div style={{ width: 36, height: 36, background: bg, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>{ic}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color }}>{v}</div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{lb}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Views 7 Hari Terakhir</div>
          <BarChart data={ANALYTICS.views} labels={ANALYTICS.days} color="#2563eb" height={100} />
        </div>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Perangkat</div>
          {Object.entries(ANALYTICS.devices).map(([k, v]) => (
            <div key={k} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}><span>{k}</span><span style={{ fontWeight: 600 }}>{v}%</span></div>
              <div style={{ height: 6, background: "#f1f5f9", borderRadius: 4 }}><div style={{ height: "100%", width: `${v}%`, background: "#2563eb", borderRadius: 4 }} /></div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Sumber Traffic</div>
          {Object.entries(ANALYTICS.sources).map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, fontSize: 13 }}>
              <span>{k}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 80, height: 6, background: "#f1f5f9", borderRadius: 4 }}><div style={{ height: "100%", width: `${v * 2}%`, background: "#f59e0b", borderRadius: 4 }} /></div>
                <span style={{ fontWeight: 600, width: 32, textAlign: "right" }}>{v}%</span>
              </div>
            </div>
          ))}
        </div>
        <div className="sb-card">
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Top Halaman</div>
          {pages.filter(p => p.views > 0).sort((a, b) => b.views - a.views).map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "7px 0", borderBottom: "1px solid #f9fafb" }}>
              <span style={{ fontWeight: 500 }}>{p.name}</span>
              <span style={{ color: "#6b7280" }}>{fmtNum(p.views)} views</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SETTINGS VIEW ────────────────────────────────────────────────────────────
function SettingsView({ toast }) {
  const [tab, setTab] = useState("profil");
  const [profile, setProfile] = useState({ name: "User Demo", email: "user@demo.com", wa: "08123456789", ig: "@user_demo", bisnis: "Sky Builder Demo", alamat: "Malang, Jawa Timur" });
  const TABS = [["profil", "Profil"], ["bisnis", "Bisnis"], ["domain", "Domain"], ["billing", "Billing"], ["integrasi", "Integrasi"], ["keamanan", "Keamanan"]];

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>Pengaturan</h1>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
        {TABS.map(([v, lb]) => <button key={v} className={`sb-btn ${tab === v ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => setTab(v)}>{lb}</button>)}
      </div>

      {tab === "profil" && (
        <div className="sb-card" style={{ maxWidth: 520 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Profil Akun</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24, fontWeight: 700 }}>U</div>
            <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12 }}>Ganti Foto</button>
          </div>
          {[["Nama Lengkap", "name"], ["Email", "email"], ["Nomor WhatsApp", "wa"], ["Instagram", "ig"]].map(([lb, k]) => (
            <div key={k} style={{ marginBottom: 14 }}>
              <label className="sb-label">{lb}</label>
              <input className="sb-input" value={profile[k]} onChange={e => setProfile(p => ({ ...p, [k]: e.target.value }))} />
            </div>
          ))}
          <button className="sb-btn sb-btn-primary" onClick={() => toast("Perubahan tersimpan.")}>Simpan Perubahan</button>
        </div>
      )}

      {tab === "billing" && (
        <div className="sb-card" style={{ maxWidth: 520 }}>
          <div style={{ background: "linear-gradient(135deg,#2563eb,#0ea5e9)", borderRadius: 12, padding: "1.5rem", color: "#fff", marginBottom: 16 }}>
            <div style={{ fontSize: 12, opacity: .8, marginBottom: 4 }}>Paket Aktif</div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Pro</div>
            <div style={{ fontSize: 13, opacity: .85, marginTop: 4 }}>5 halaman · Unlimited views · Custom domain · Sky Code Studio</div>
          </div>
          <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center" }}>⬆ Upgrade ke Business — Rp 299rb/bln</button>
        </div>
      )}

      {tab === "domain" && (
        <div className="sb-card" style={{ maxWidth: 520 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Domain</div>
          <div style={{ marginBottom: 14 }}>
            <label className="sb-label">Sky Link Default</label>
            <div style={{ padding: "9px 12px", background: "#f8fafc", borderRadius: 8, fontSize: 14, border: "1px solid #e5e7eb", color: "#374151" }}>skybuilder.id/user-demo</div>
          </div>
          <div style={{ marginBottom: 14 }}>
            <label className="sb-label">Custom Domain</label>
            <input className="sb-input" placeholder="namadomain.com" />
          </div>
          <button className="sb-btn sb-btn-primary" onClick={() => toast("Domain berhasil disimpan.")}>Sambungkan Domain</button>
        </div>
      )}

      {(tab === "bisnis" || tab === "integrasi" || tab === "keamanan") && (
        <div className="sb-card" style={{ maxWidth: 520 }}>
          <EmptyState icon="🔧" title="Segera Hadir" desc="Fitur ini sedang dalam pengembangan." />
        </div>
      )}
    </div>
  );
}

// ─── ADMIN VIEW ───────────────────────────────────────────────────────────────
function AdminView() {
  const [tab, setTab] = useState("dashboard");
  const users = [
    { id: 1, name: "Rina Wardhani", email: "rina@mail.com", plan: "Pro", pages: 4, status: true, joined: "2025-04-01" },
    { id: 2, name: "Budi Santoso", email: "budi@mail.com", plan: "Gratis", pages: 1, status: true, joined: "2025-05-10" },
    { id: 3, name: "Dewi Lestari", email: "dewi@mail.com", plan: "Business", pages: 12, status: false, joined: "2025-03-15" },
    { id: 4, name: "Ahmad Fauzi", email: "ahmad@mail.com", plan: "Starter", pages: 3, status: true, joined: "2025-05-22" },
  ];

  const TABS = [["dashboard", "Dashboard"], ["users", "Kelola User"], ["templates", "Kelola Template"], ["pricing", "Paket Harga"]];

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", animation: "fadeIn .25s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>🛡️ Admin Panel</h1>
        <span style={{ background: "#fef9c3", color: "#a16207", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>ADMIN</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {TABS.map(([v, lb]) => <button key={v} className={`sb-btn ${tab === v ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 12, padding: "6px 14px" }} onClick={() => setTab(v)}>{lb}</button>)}
      </div>

      {tab === "dashboard" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 20 }}>
            {[["👥", "Total User", "248", "#eff6ff", "#2563eb"], ["📄", "Total Halaman", "1,024", "#f0fdf4", "#22c55e"], ["✅", "Published", "724", "#dcfce7", "#16a34a"], ["👁️", "Platform Views", "48.2k", "#fdf4ff", "#9333ea"], ["💰", "Revenue", "Rp 12.4jt", "#fff7ed", "#ea580c"]].map(([ic, lb, v, bg, color]) => (
              <div key={lb} className="sb-card">
                <div style={{ width: 36, height: 36, background: bg, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 10 }}>{ic}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color }}>{v}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{lb}</div>
              </div>
            ))}
          </div>
          <div className="sb-card">
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>User Baru 7 Hari</div>
            <BarChart data={[12, 18, 24, 15, 30, 22, 28]} labels={ANALYTICS.days} color="#8b5cf6" height={100} />
          </div>
        </>
      )}

      {tab === "users" && (
        <div className="sb-card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Kelola User ({users.length})</div>
            <input className="sb-input" style={{ maxWidth: 220 }} placeholder="🔍 Cari user..." />
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                {["Nama", "Email", "Paket", "Halaman", "Status", "Bergabung"].map(h => <th key={h} style={{ padding: "8px 12px", textAlign: "left", color: "#9ca3af", fontWeight: 600, fontSize: 11 }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                    <td style={{ padding: "10px 12px", fontWeight: 500 }}>{u.name}</td>
                    <td style={{ padding: "10px 12px", color: "#6b7280" }}>{u.email}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ background: u.plan === "Business" ? "#dcfce7" : u.plan === "Pro" ? "#dbeafe" : "#f3f4f6", color: u.plan === "Business" ? "#16a34a" : u.plan === "Pro" ? "#1d4ed8" : "#6b7280", padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{u.plan}</span>
                    </td>
                    <td style={{ padding: "10px 12px" }}>{u.pages}</td>
                    <td style={{ padding: "10px 12px" }}><StatusBadge status={u.status ? "published" : "archived"} /></td>
                    <td style={{ padding: "10px 12px", color: "#9ca3af" }}>{u.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "pricing" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
          {[["Gratis", "0", ["1 halaman", "Subdomain Sky", "5 blok", "Sky Code: 3x/hari"], false], ["Starter", "79.000", ["3 halaman", "Subdomain Sky", "Semua blok", "Sky Code: 10x/hari"], false], ["Pro", "149.000", ["5 halaman", "Custom domain", "Semua blok", "Sky Code: 30x/hari", "Analytics"], true], ["Business", "299.000", ["Unlimited halaman", "Custom domain", "Semua blok", "Sky Code: unlimited", "Analytics Pro", "Prioritas support"], false]].map(([name, price, features, popular]) => (
            <div key={name} className="sb-card" style={{ border: popular ? "2px solid #2563eb" : "", position: "relative" }}>
              {popular && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: "#2563eb", color: "#fff", padding: "2px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>POPULER</div>}
              <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#2563eb", marginBottom: 14 }}>{price === "0" ? "Gratis" : `Rp ${Number(price).toLocaleString("id")}/bln`}</div>
              <ul style={{ paddingLeft: 16, fontSize: 13, color: "#374151", lineHeight: 2 }}>
                {features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === "templates" && (
        <div className="sb-card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Kelola Template ({TEMPLATES.length})</div>
            <button className="sb-btn sb-btn-primary" style={{ fontSize: 12 }}>+ Tambah Template</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 10 }}>
            {TEMPLATES.map(t => (
              <div key={t.id} style={{ border: "1px solid #e5e7eb", borderRadius: 10, padding: "0.875rem", display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontSize: 24 }}>{t.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
                <span style={{ background: t.badge === "Pro" ? "#dbeafe" : "#dcfce7", color: t.badge === "Pro" ? "#1d4ed8" : "#16a34a", padding: "2px 7px", borderRadius: 20, fontSize: 10, fontWeight: 700, alignSelf: "start" }}>{t.badge}</span>
                <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                  <button className="sb-btn sb-btn-ghost" style={{ flex: 1, fontSize: 11, padding: "3px", justifyContent: "center" }}>✏️</button>
                  <button className="sb-btn sb-btn-danger" style={{ flex: 1, fontSize: 11, padding: "3px", justifyContent: "center" }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CREATE WIZARD ────────────────────────────────────────────────────────────
function CreateWizard({ onClose, onCreate }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", slug: "", type: "", desc: "", wa: "", template: null, mode: "visual", status: "draft" });
  const set = (k, v) => setData(p => ({ ...p, [k]: v }));

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#fff", borderRadius: 16, width: "min(90vw, 580px)", maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,.2)" }}>
        {/* Header */}
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "start" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 17 }}>Buat Halaman Baru</div>
            <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
              {[1, 2, 3].map(s => <div key={s} style={{ width: 56, height: 4, borderRadius: 4, background: step >= s ? "#2563eb" : "#e5e7eb", transition: "background .3s" }} />)}
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>Step {step} dari 3 — {["Data Dasar", "Pilih Template", "Mode Pembuatan"][step - 1]}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#9ca3af", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ padding: "1.5rem" }}>
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, animation: "fadeIn .2s" }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Isi data dasar halaman</div>
              <div>
                <label className="sb-label">Nama Halaman *</label>
                <input className="sb-input" placeholder="cth: Toko Jajan Mama" value={data.name} onChange={e => { set("name", e.target.value); set("slug", slugify(e.target.value)); }} />
              </div>
              <div>
                <label className="sb-label">Slug URL</label>
                <div style={{ display: "flex", border: "1.5px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
                  <span style={{ padding: "9px 10px", background: "#f8fafc", color: "#9ca3af", fontSize: 13, borderRight: "1px solid #e5e7eb", whiteSpace: "nowrap" }}>skybuilder.id/</span>
                  <input style={{ flex: 1, padding: "9px 10px", border: "none", outline: "none", fontSize: 13, fontFamily: "inherit" }} value={data.slug} onChange={e => set("slug", slugify(e.target.value))} />
                </div>
              </div>
              <div>
                <label className="sb-label">Jenis Halaman</label>
                <select className="sb-input" value={data.type} onChange={e => set("type", e.target.value)}>
                  <option value="">Pilih jenis...</option>
                  {["Landing Page", "Link Bio", "Katalog Produk", "Produk Digital", "UMKM", "Percetakan", "Sekolah", "Portofolio", "Event", "Custom"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="sb-label">Nomor WhatsApp</label>
                <input className="sb-input" placeholder="08123456789" value={data.wa} onChange={e => set("wa", e.target.value)} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ animation: "fadeIn .2s" }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Pilih Template Awal</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxHeight: 380, overflowY: "auto" }}>
                {TEMPLATES.map(t => (
                  <div key={t.id} onClick={() => set("template", t)} style={{ border: `2px solid ${data.template?.id === t.id ? "#2563eb" : "#e5e7eb"}`, borderRadius: 10, padding: "0.875rem", cursor: "pointer", background: data.template?.id === t.id ? "#eff6ff" : "#fff", transition: "all .15s" }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{t.icon}</div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
                    <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2, marginBottom: 6 }}>{t.desc}</div>
                    <span style={{ background: t.badge === "Pro" ? "#dbeafe" : "#dcfce7", color: t.badge === "Pro" ? "#1d4ed8" : "#16a34a", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>{t.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ animation: "fadeIn .2s" }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Pilih Mode Pembuatan</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[["visual", "🧩", "Visual Builder", "Susun halaman dari blok konten siap pakai. Cocok untuk semua level."], ["skycode", "⚡", "Sky Code Studio", "Tulis prompt, AI generate website otomatis. Hasil lebih bebas dan custom."], ["import", "🌐", "Import dari URL", "Ambil HTML dari halaman web publik sebagai starting point."]].map(([v, ic, lb, desc]) => (
                  <div key={v} onClick={() => set("mode", v)} style={{ border: `2px solid ${data.mode === v ? "#2563eb" : "#e5e7eb"}`, borderRadius: 10, padding: "1rem 1.25rem", cursor: "pointer", background: data.mode === v ? "#eff6ff" : "#fff", transition: "all .15s", display: "flex", gap: 14, alignItems: "center" }}>
                    <span style={{ fontSize: 28, flexShrink: 0 }}>{ic}</span>
                    <div><div style={{ fontWeight: 600, fontSize: 14 }}>{lb}</div><div style={{ fontSize: 12, color: "#6b7280", marginTop: 3 }}>{desc}</div></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: "1rem 1.5rem", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between" }}>
          <button className="sb-btn sb-btn-secondary" onClick={step === 1 ? onClose : () => setStep(s => s - 1)}>{step === 1 ? "Batal" : "← Kembali"}</button>
          <div style={{ display: "flex", gap: 8 }}>
            {step === 3 && <button className="sb-btn sb-btn-ghost" onClick={() => onCreate({ ...data, name: data.name || "Halaman Baru", slug: data.slug || "halaman-baru", template: "Kosong" })}>Skip</button>}
            {step < 3 ? (
              <button className="sb-btn sb-btn-primary" onClick={() => setStep(s => s + 1)} disabled={step === 1 && !data.name.trim()}>Lanjut →</button>
            ) : (
              <button className="sb-btn sb-btn-primary" onClick={() => onCreate({ ...data, template: data.template?.name || "Kosong" })}>🚀 Buat Halaman</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── EDITOR VIEW ──────────────────────────────────────────────────────────────
function EditorView({ page, onBack, toast }) {
  const [blocks, setBlocks] = useState([
    { id: 1, type: "hero", name: "Hero Section", content: { title: page.name, subtitle: "Selamat datang! Edit teks ini.", cta: "Hubungi Kami" }, hidden: false },
    { id: 2, type: "features", name: "Features", content: { items: ["Kualitas Terjamin", "Harga Terjangkau", "Pengiriman Cepat"] }, hidden: false },
    { id: 3, type: "cta", name: "Tombol CTA", content: { label: "Order via WhatsApp", url: "https://wa.me/628123456789" }, hidden: false },
    { id: 4, type: "footer", name: "Footer", content: {}, hidden: false },
  ]);
  const [panel, setPanel] = useState(null);
  const [published, setPublished] = useState(page.status === "published");
  const [theme, setTheme] = useState({ primary: "#2563eb", bg: "#ffffff", font: "Inter", radius: "8px" });
  const [seo, setSeo] = useState({ title: page.name, desc: "", keyword: "" });
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [device, setDevice] = useState("desktop");
  const [customCode, setCustomCode] = useState({ head: "", bodyStart: "", bodyEnd: "", css: "", js: "" });

  const moveBlock = (id, dir) => setBlocks(prev => {
    const idx = prev.findIndex(b => b.id === id);
    const next = [...prev];
    const swap = idx + (dir === "up" ? -1 : 1);
    if (swap < 0 || swap >= next.length) return prev;
    [next[idx], next[swap]] = [next[swap], next[idx]];
    return next;
  });

  const deleteBlock = (id) => { setBlocks(prev => prev.filter(b => b.id !== id)); toast("Blok berhasil dihapus."); setSelectedBlock(null); };
  const duplicateBlock = (block) => { setBlocks(prev => { const idx = prev.findIndex(b => b.id === block.id); const copy = { ...block, id: Date.now() }; const next = [...prev]; next.splice(idx + 1, 0, copy); return next; }); toast("Blok berhasil diduplikasi."); };
  const addBlock = (bt) => { setBlocks(prev => [...prev, { id: Date.now(), type: bt.id, name: bt.name, content: {}, hidden: false }]); toast("Blok berhasil ditambahkan."); setPanel(null); };

  const checklist = [
    [blocks.some(b => b.type === "hero"), "Hero section tersedia"],
    [blocks.some(b => b.type === "cta" || b.type === "ctabanner"), "CTA tersedia"],
    [page.wa?.length > 0, "Nomor WhatsApp tersedia"],
    [seo.title.length > 0, "SEO title tersedia"],
    [seo.desc.length >= 50, "SEO description ideal"],
    [blocks.length >= 3, "Minimal 3 section"],
    [blocks.some(b => b.type === "footer"), "Footer tersedia"],
  ];

  const deviceWidth = { desktop: "100%", tablet: "768px", mobile: "390px" };
  const TOOLBAR = [["blocks", "➕ Blok"], ["theme", "🎨 Tema"], ["seo", "🔍 SEO"], ["customcode", "💻 Code"], ["checklist", "✅ Checklist"]];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
      {/* Topbar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 14px", height: 52, display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <button className="sb-btn sb-btn-ghost" style={{ padding: "5px 10px", fontSize: 13 }} onClick={onBack}>← Kembali</button>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 200 }}>{page.name}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>/{page.slug}</div>
        </div>
        <StatusBadge status={published ? "published" : "draft"} />
        <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12, padding: "5px 10px" }} onClick={() => toast("Perubahan tersimpan.")}>💾 Simpan</button>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 12, padding: "5px 10px" }} onClick={() => setPanel(panel === "preview" ? null : "preview")}>👁️ Preview</button>
          <button className="sb-btn sb-btn-primary" style={{ fontSize: 12, padding: "5px 14px" }} onClick={() => { setPublished(true); toast("Halaman berhasil dipublish!"); }}>🚀 Publish</button>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ background: "#f8fafc", borderBottom: "1px solid #e5e7eb", padding: "0 12px", height: 40, display: "flex", alignItems: "center", gap: 4, overflowX: "auto", flexShrink: 0 }}>
        {TOOLBAR.map(([v, lb]) => (
          <button key={v} className={`sb-btn ${panel === v ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 11, padding: "4px 10px", whiteSpace: "nowrap" }} onClick={() => setPanel(panel === v ? null : v)}>{lb}</button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 11, padding: "4px 8px" }} title="Undo">↩</button>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 11, padding: "4px 8px" }} title="Redo">↪</button>
          <button className="sb-btn sb-btn-ghost" style={{ fontSize: 11, padding: "4px 8px" }} onClick={() => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([`<!DOCTYPE html><html><body>${blocks.map(b => `<div>${b.name}</div>`).join("")}</body></html>`], { type: "text/html" })); a.download = `${page.slug}.html`; a.click(); toast("File HTML berhasil diunduh."); }}>⬇ Download</button>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Canvas */}
        {panel !== "preview" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem", background: "#f1f5f9" }}>
            <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10 }}>
              {blocks.length === 0 && (
                <EmptyState icon="🧩" title="Canvas Kosong" desc="Tambahkan blok untuk mulai membangun halaman." action="+ Tambah Blok" onClick={() => setPanel("blocks")} />
              )}
              {blocks.map(block => (
                <div key={block.id} onClick={() => setSelectedBlock(block.id)} style={{ background: "#fff", border: `2px solid ${selectedBlock === block.id ? "#2563eb" : "#e5e7eb"}`, borderRadius: 10, overflow: "hidden", opacity: block.hidden ? 0.45 : 1, transition: "border .15s", cursor: "pointer" }}>
                  {/* Block toolbar */}
                  <div style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9", padding: "6px 12px", display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280", flex: 1 }}>
                      {BLOCK_TYPES.find(b => b.id === block.type)?.icon} {block.name}
                    </span>
                    <div style={{ display: "flex", gap: 2 }}>
                      {[["⬆", () => moveBlock(block.id, "up")], ["⬇", () => moveBlock(block.id, "down")], ["📋", () => duplicateBlock(block)], [block.hidden ? "👁️" : "🙈", () => setBlocks(prev => prev.map(b => b.id === block.id ? { ...b, hidden: !b.hidden } : b))], ["🗑️", () => deleteBlock(block.id)]].map(([ic, fn], i) => (
                        <button key={i} onClick={e => { e.stopPropagation(); fn(); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, padding: "2px 6px", borderRadius: 4, color: "#6b7280" }}
                          onMouseEnter={e => e.currentTarget.style.background = "#e5e7eb"}
                          onMouseLeave={e => e.currentTarget.style.background = "none"}>{ic}</button>
                      ))}
                    </div>
                  </div>
                  {/* Block preview */}
                  <div style={{ padding: "1rem 1.25rem" }}>
                    <BlockPreview block={block} theme={theme} />
                  </div>
                </div>
              ))}
              {blocks.length > 0 && (
                <button className="sb-btn sb-btn-ghost" style={{ width: "100%", justifyContent: "center", borderStyle: "dashed", fontSize: 13 }} onClick={() => setPanel("blocks")}>+ Tambah Blok</button>
              )}
            </div>
          </div>
        )}

        {/* Preview mode */}
        {panel === "preview" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "10px 16px", background: "#fff", borderBottom: "1px solid #e5e7eb", display: "flex", gap: 8 }}>
              {["desktop", "tablet", "mobile"].map(d => (
                <button key={d} className={`sb-btn ${device === d ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 11, padding: "5px 12px" }} onClick={() => setDevice(d)}>
                  {d === "desktop" ? "🖥️" : "📱"} {d}
                </button>
              ))}
            </div>
            <div style={{ flex: 1, overflow: "auto", background: "#f1f5f9", display: "flex", justifyContent: "center", padding: 24 }}>
              <div style={{ width: deviceWidth[device], transition: "width .3s", background: "#fff", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,.12)", padding: "1.5rem", minHeight: 400 }}>
                <h2 style={{ color: theme.primary, marginBottom: 16, fontSize: 24 }}>{page.name}</h2>
                {blocks.filter(b => !b.hidden).map(b => <div key={b.id} style={{ marginBottom: 16 }}><BlockPreview block={b} theme={theme} /></div>)}
              </div>
            </div>
          </div>
        )}

        {/* Right panels */}
        {panel && panel !== "preview" && (
          <div style={{ width: 310, borderLeft: "1px solid #e5e7eb", background: "#fff", overflowY: "auto", flexShrink: 0 }}>
            {/* Add Blocks */}
            {panel === "blocks" && (
              <div style={{ padding: "1rem" }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Tambah Blok</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>Pilih tipe konten yang ingin ditambahkan.</div>
                <input className="sb-input" placeholder="🔍 Cari blok..." style={{ marginBottom: 14 }} />
                {["Konten", "Lanjutan"].map(cat => (
                  <div key={cat} style={{ marginBottom: 14 }}>
                    <div className="sb-section-title" style={{ marginBottom: 8 }}>{cat}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      {BLOCK_TYPES.filter(b => b.cat === cat).map(bt => (
                        <button key={bt.id} onClick={() => addBlock(bt)} style={{ display: "flex", gap: 10, alignItems: "center", padding: "8px 10px", border: "1px solid #e5e7eb", borderRadius: 8, background: "#fff", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}
                          onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                          onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                          <span style={{ fontSize: 18, flexShrink: 0 }}>{bt.icon}</span>
                          <div><div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{bt.name}</div><div style={{ fontSize: 11, color: "#9ca3af" }}>{bt.desc}</div></div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Theme */}
            {panel === "theme" && (
              <div style={{ padding: "1rem" }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Tema Halaman</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>Atur warna, font, dan radius global.</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                  {[["minimal", "#2563eb", "#fff"], ["bold", "#111827", "#fff"], ["elegant", "#78716c", "#fafaf9"], ["dark", "#94a3b8", "#0f172a"], ["playful", "#ec4899", "#fff"]].map(([lb, pri, bg]) => (
                    <button key={lb} className="sb-btn sb-btn-secondary" style={{ fontSize: 11 }} onClick={() => { setTheme(p => ({ ...p, primary: pri, bg })); toast("Tema berhasil disimpan."); }}>{lb}</button>
                  ))}
                </div>
                {[["Warna Primary", "primary", "color"], ["Background", "bg", "color"]].map(([lb, k, t]) => (
                  <div key={k} style={{ marginBottom: 12 }}>
                    <label className="sb-label">{lb}</label>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <input type="color" value={theme[k]} onChange={e => setTheme(p => ({ ...p, [k]: e.target.value }))} style={{ width: 36, height: 36, border: "1px solid #e5e7eb", borderRadius: 6, cursor: "pointer" }} />
                      <span style={{ fontSize: 13, color: "#374151" }}>{theme[k]}</span>
                    </div>
                  </div>
                ))}
                <div style={{ marginBottom: 12 }}>
                  <label className="sb-label">Font</label>
                  <select className="sb-input" value={theme.font} onChange={e => setTheme(p => ({ ...p, font: e.target.value }))}>
                    {["System Default", "Inter", "Poppins", "Manrope", "Plus Jakarta Sans", "Montserrat"].map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label className="sb-label">Border Radius</label>
                  <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                    {["0px", "4px", "8px", "12px", "16px", "24px"].map(r => (
                      <button key={r} className={`sb-btn ${theme.radius === r ? "sb-btn-primary" : "sb-btn-secondary"}`} style={{ fontSize: 11, padding: "4px 8px" }} onClick={() => setTheme(p => ({ ...p, radius: r }))}>{r}</button>
                    ))}
                  </div>
                </div>
                <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => toast("Tema berhasil disimpan.")}>Simpan Tema</button>
              </div>
            )}

            {/* SEO */}
            {panel === "seo" && (
              <div style={{ padding: "1rem" }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Pengaturan SEO</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 14 }}>Meta, Open Graph, dan analisa SEO.</div>
                {[["Meta Title", "title", `${seo.title.length}/60`], ["Meta Description", "desc", `${seo.desc.length}/160`], ["Focus Keyword", "keyword", ""]].map(([lb, k, hint]) => (
                  <div key={k} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <label className="sb-label" style={{ margin: 0 }}>{lb}</label>
                      {hint && <span style={{ fontSize: 11, color: (k === "title" && seo[k].length > 60) || (k === "desc" && seo[k].length > 160) ? "#ef4444" : "#9ca3af" }}>{hint}</span>}
                    </div>
                    {k === "desc" ? <textarea className="sb-input" rows={3} value={seo[k]} onChange={e => setSeo(p => ({ ...p, [k]: e.target.value }))} /> : <input className="sb-input" value={seo[k]} onChange={e => setSeo(p => ({ ...p, [k]: e.target.value }))} />}
                  </div>
                ))}
                <div style={{ background: "#f8fafc", borderRadius: 10, padding: "12px", marginTop: 14, marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>Analisa SEO</div>
                  {[["Meta title ada", seo.title.length > 0], ["Meta description ideal (50-160 char)", seo.desc.length >= 50 && seo.desc.length <= 160], ["Ada hero/H1", blocks.some(b => b.type === "hero")], ["Ada FAQ", blocks.some(b => b.type === "faq")], ["Ada CTA", blocks.some(b => b.type === "cta")]].map(([lb, ok]) => (
                    <div key={lb} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 7, fontSize: 12 }}>
                      <span>{ok ? "✅" : "⚠️"}</span><span style={{ color: ok ? "#111827" : "#9ca3af" }}>{lb}</span>
                    </div>
                  ))}
                </div>
                <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => toast("SEO berhasil disimpan.")}>Simpan SEO</button>
              </div>
            )}

            {/* Custom Code */}
            {panel === "customcode" && (
              <div style={{ padding: "1rem" }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Custom Code</div>
                <div style={{ background: "#fef9c3", border: "1px solid #fde047", borderRadius: 8, padding: "8px 10px", fontSize: 11, color: "#a16207", marginBottom: 12 }}>⚠️ Untuk konten visual gunakan Blok HTML. Panel ini khusus script non-visual.</div>
                {[["Head Code", "head", "<!-- GA, Meta Pixel, verification tag -->"], ["Body Start", "bodyStart", "<!-- Chat widget, dll -->"], ["Body End", "bodyEnd", "<!-- Script tracking -->"], ["Custom CSS", "css", "/* CSS global custom */"], ["Custom JS", "js", "// JS custom"]].map(([lb, k, ph]) => (
                  <div key={k} style={{ marginBottom: 12 }}>
                    <label className="sb-label">{lb}</label>
                    <textarea className="sb-input" rows={3} value={customCode[k]} onChange={e => setCustomCode(p => ({ ...p, [k]: e.target.value }))} placeholder={ph} style={{ fontFamily: "monospace", fontSize: 11 }} />
                  </div>
                ))}
                <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => toast("Custom code berhasil disimpan.")}>Simpan Custom Code</button>
              </div>
            )}

            {/* Checklist */}
            {panel === "checklist" && (
              <div style={{ padding: "1rem" }}>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 14 }}>Checklist Halaman</div>
                {checklist.map(([ok, lb]) => (
                  <div key={lb} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 0", borderBottom: "1px solid #f9fafb" }}>
                    <span style={{ fontSize: 16 }}>{ok ? "✅" : "⚠️"}</span>
                    <span style={{ fontSize: 13, color: ok ? "#111827" : "#9ca3af" }}>{lb}</span>
                  </div>
                ))}
                <div style={{ marginTop: 14, padding: "10px 12px", background: checklist.every(([ok]) => ok) ? "#f0fdf4" : "#fffbeb", borderRadius: 8, fontSize: 13, fontWeight: 600, color: checklist.every(([ok]) => ok) ? "#16a34a" : "#a16207" }}>
                  {checklist.filter(([ok]) => ok).length}/{checklist.length} item terpenuhi
                </div>
                <button className="sb-btn sb-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 14 }} onClick={() => toast("Halaman berhasil dipublish!")} disabled={checklist.filter(([ok]) => ok).length < 4}>
                  🚀 Publish Sekarang
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function BlockPreview({ block, theme }) {
  const c = theme?.primary || "#2563eb";
  if (block.type === "hero") return (
    <div style={{ padding: "0.5rem 0" }}>
      <div style={{ fontSize: 22, fontWeight: 800, color: c, marginBottom: 6 }}>{block.content.title || "Hero Section"}</div>
      <div style={{ color: "#6b7280", fontSize: 14, marginBottom: 12 }}>{block.content.subtitle || "Subjudul yang menarik perhatian."}</div>
      <button style={{ background: c, color: "#fff", border: "none", padding: "8px 20px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>{block.content.cta || "Mulai Sekarang"}</button>
    </div>
  );
  if (block.type === "features") return (
    <div>
      <div style={{ fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 8 }}>✨ Keunggulan Kami</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(block.content.items || ["Fitur 1", "Fitur 2", "Fitur 3"]).map((f, i) => (
          <div key={i} style={{ background: "#f8fafc", border: "1px solid #e5e7eb", borderRadius: 8, padding: "6px 12px", fontSize: 12 }}>⭐ {f}</div>
        ))}
      </div>
    </div>
  );
  if (block.type === "cta" || block.type === "ctabanner") return (
    <div style={{ textAlign: "center", padding: "0.25rem 0" }}>
      <button style={{ background: "#25D366", color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 600 }}>💬 {block.content.label || "Order via WhatsApp"}</button>
    </div>
  );
  if (block.type === "testimonial") return (
    <div style={{ background: "#f8fafc", borderRadius: 8, padding: "0.75rem 1rem" }}>
      <div style={{ fontSize: 13, color: "#374151", marginBottom: 6 }}>"Produk yang sangat berkualitas dan memuaskan!"</div>
      <div style={{ fontSize: 12, color: "#9ca3af" }}>⭐⭐⭐⭐⭐ — Pelanggan Setia</div>
    </div>
  );
  if (block.type === "pricing") return (
    <div style={{ display: "flex", gap: 8 }}>
      {["Basic", "Pro", "Business"].map((p, i) => (
        <div key={p} style={{ flex: 1, border: `2px solid ${i === 1 ? c : "#e5e7eb"}`, borderRadius: 8, padding: "0.75rem", textAlign: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{p}</div>
          <div style={{ color: c, fontWeight: 700, fontSize: 14 }}>{["Gratis", "Rp 99rb", "Rp 199rb"][i]}</div>
        </div>
      ))}
    </div>
  );
  if (block.type === "faq") return (
    <div>
      {["Apa yang Anda jual?", "Berapa lama pengiriman?"].map((q, i) => (
        <div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: "10px 12px", marginBottom: 6, fontSize: 13 }}>
          <div style={{ fontWeight: 500 }}>❓ {q}</div>
        </div>
      ))}
    </div>
  );
  if (block.type === "stats") return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
      {[["500+", "Pelanggan"], ["98%", "Puas"], ["24/7", "Support"]].map(([v, lb]) => (
        <div key={lb} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: c }}>{v}</div>
          <div style={{ fontSize: 11, color: "#6b7280" }}>{lb}</div>
        </div>
      ))}
    </div>
  );
  if (block.type === "footer") return <div style={{ textAlign: "center", color: "#9ca3af", fontSize: 12, padding: "0.5rem 0" }}>© 2025 {block.content.brand || "Nama Bisnis"} · Dibuat dengan Sky Builder ☁️</div>;
  if (block.type === "spacer") return <div style={{ height: 20, borderTop: "1px dashed #e5e7eb" }} />;
  if (block.type === "html") return <div style={{ background: "#0f172a", borderRadius: 6, padding: "0.75rem", fontSize: 11, color: "#94a3b8", fontFamily: "monospace" }}>&lt;!-- HTML Bebas --&gt;</div>;
  if (block.type === "linklist") return (
    <div style={{ maxWidth: 280, margin: "0 auto" }}>
      {["🔗 Instagram", "🔗 YouTube", "🔗 TikTok"].map(l => (
        <div key={l} style={{ border: "1.5px solid #e5e7eb", borderRadius: 8, padding: "8px 16px", marginBottom: 6, fontSize: 13, textAlign: "center" }}>{l}</div>
      ))}
    </div>
  );
  if (block.type === "video") return <div style={{ background: "#0f172a", borderRadius: 8, padding: "2rem", textAlign: "center", color: "#64748b", fontSize: 13 }}>🎬 Video Embed</div>;
  if (block.type === "form") return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 300 }}>
      <input placeholder="Nama lengkap" style={{ padding: "7px 10px", border: "1px solid #e5e7eb", borderRadius: 6, fontSize: 13 }} readOnly />
      <input placeholder="Email" style={{ padding: "7px 10px", border: "1px solid #e5e7eb", borderRadius: 6, fontSize: 13 }} readOnly />
      <button style={{ background: c, color: "#fff", border: "none", padding: "8px", borderRadius: 6, fontSize: 13, cursor: "pointer" }}>Kirim</button>
    </div>
  );
  return (
    <div style={{ padding: "0.5rem 0", color: "#374151", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 20 }}>{BLOCK_TYPES.find(b => b.id === block.type)?.icon || "🧩"}</span>
      <span style={{ fontWeight: 500 }}>{block.name}</span>
    </div>
  );
}
