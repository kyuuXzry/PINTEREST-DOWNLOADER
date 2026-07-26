# Pinterest Image Scraper Plugin for WhatsApp Bot

Plugin ini memungkinkan bot WhatsApp berbasis Baileys untuk mencari dan mendownload gambar dari Pinterest secara otomatis.

---

## ✨ Fitur

- Mencari gambar berdasarkan keyword (misal `hidup jokowi`, `bu puan cantik`, `fufufafa`).
- Mengambil **50 gambar** dari beberapa halaman Pinterest.
- Memilih **10 gambar secara acak** dan mengirimnya sebagai **album** (multiple images) ke WhatsApp.
- Menggunakan **CookieJar otomatis** – tidak perlu update cookie manual.
- Mendukung **Owner & Premium** – bebas limit, user biasa tetap kena limit harian.

---

## 📦 Persyaratan & Dukungan Modul

- Bot WhatsApp menggunakan **Baileys**.
- Node.js versi **16+**.
- Plugin ini **mendukung dua jenis modul**:
  - **CommonJS (CJS)** – menggunakan `require()`.
  - **ES Module (ESM)** – menggunakan `import`.

---

## 🔧 Instalasi

### Untuk CommonJS
1. **Copy** file `pinterest.js` ke folder `plugins` bot Anda.
2. **Install** dependensi:
   ```bash
   npm install axios axios-cookiejar-support tough-cookie

Note sesuaikan dengan struktur bot kalian