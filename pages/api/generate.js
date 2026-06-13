const usageMap = {};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { prompt, userId = "guest" } = req.body;
  if (!prompt || prompt.trim().length < 5) return res.status(400).json({ error: "Prompt terlalu pendek." });

  const today = new Date().toISOString().slice(0, 10);
  const key = `${userId}_${today}`;
  usageMap[key] = (usageMap[key] || 0) + 1;
  if (usageMap[key] > 30) return res.status(429).json({ error: "Batas 30x/hari tercapai." });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) return res.status(500).json({ error: "GEMINI_API_KEY belum diset di .env.local" });

  const fullPrompt = `Kamu adalah web developer profesional Indonesia. Buat website HTML LENGKAP, INDAH, dan PROFESIONAL.

ATURAN WAJIB:
1. Balas HANYA dengan kode HTML — mulai dari <!DOCTYPE html>
2. TIDAK ADA penjelasan, markdown, atau backtick sama sekali
3. Inline CSS yang detail, modern, dan responsif
4. Semua konten Bahasa Indonesia yang natural
5. Mobile responsive wajib (flexbox/grid + media query)
6. Struktur: navbar sticky, hero section, min 3 section konten, footer
7. Tombol WhatsApp wajib (wa.me/628123456789 sebagai placeholder)
8. Gunakan Google Fonts via CDN (Inter atau Poppins)
9. Warna konsisten dan profesional, pakai CSS variables
10. Animasi CSS sederhana (fade-in, hover effect, smooth scroll)
11. Desain terlihat seperti website profesional sungguhan

Buat website untuk: ${prompt}

Wajib ada:
- Navbar dengan logo & menu navigasi
- Hero section: headline kuat, subheadline, tombol CTA
- Section layanan/produk dengan card grid yang bagus
- Section keunggulan atau statistik dengan angka impresif  
- Testimonial pelanggan dengan rating bintang
- Section kontak dengan tombol WhatsApp besar & info kontak
- Footer dengan copyright dan link sosmed

INGAT: Balas HANYA kode HTML, mulai dari <!DOCTYPE html>, tidak ada apapun sebelum atau sesudahnya.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 8192 },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || "Gemini API error");
    }

    const data = await response.json();
    let html = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    html = html.replace(/```html\n?/gi, "").replace(/```\n?/gi, "").trim();
    if (!html.toLowerCase().includes("<!doctype")) {
      html = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Generated</title></head><body>${html}</body></html>`;
    }

    const usage = data.usageMetadata || {};
    return res.status(200).json({
      html,
      meta: {
        model: "gemini-2.0-flash",
        inputTokens: usage.promptTokenCount || 0,
        outputTokens: usage.candidatesTokenCount || 0,
        usageToday: usageMap[key],
        limitPerDay: 30,
      },
    });
  } catch (error) {
    console.error("Gemini error:", error);
    return res.status(500).json({ error: error.message || "Gagal generate" });
  }
}
