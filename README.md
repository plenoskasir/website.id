# ☁️ Sky Builder — Full MVP (Next.js + Gemini AI)

Platform website builder lengkap dengan dashboard, editor, Sky Code Studio, dan AI generate via Gemini.

---

## 🚀 Setup Cepat

### 1. Install
```bash
npm install
```

### 2. API Key Gemini (GRATIS)
1. Buka https://aistudio.google.com
2. Login Google → **Get API Key** → **Create API Key**
3. Copy key (format: AIzaSy...)

```bash
cp .env.local.example .env.local
# Edit .env.local → isi GEMINI_API_KEY
```

### 3. Jalankan
```bash
npm run dev
```
Buka http://localhost:3000

---

## 📁 Struktur

```
skybuilder-full/
├── pages/
│   ├── _app.jsx          ← App wrapper
│   ├── _document.jsx     ← HTML document
│   ├── index.jsx         ← Seluruh UI Sky Builder
│   └── api/
│       └── generate.js   ← Gemini API proxy
├── styles/
│   └── globals.css
├── .env.local            ← API key (jangan di-commit!)
└── package.json
```

## ✨ Fitur Lengkap

- 📊 Dashboard dengan statistik & grafik
- 📄 Halaman Saya — CRUD, duplikasi, copy link
- 🧩 Editor visual dengan 19 tipe blok
- 🎨 Tema global — warna, font, border radius
- 🔍 SEO panel — meta, analisa SEO
- 💻 Custom Code — head, body, CSS, JS
- ✅ Checklist publish
- ⚡ Sky Code Studio — generate AI via Gemini GRATIS
- 🎨 Template 10 pilihan
- 🛍️ Produk/Katalog
- 📈 Analytics dengan dummy data
- ⚙️ Pengaturan akun, domain, billing
- 🛡️ Admin panel — user, template, pricing

## ☁️ Deploy ke Vercel
```bash
npx vercel
# Set GEMINI_API_KEY di Vercel Dashboard → Environment Variables
```
