/*
 * © Paduka Kyuu
 * WhatsApp : 628567126744
 * Instagram : Rissxzry_
 * Jangan hapus credit, hargai creator
 *
 * Pinterest Image Scraper - Versi CLI (Termux)
 * Gambar langsung tersimpan ke galeri: /storage/emulated/0/Pictures/Pinterest
 *
 * INSTALL DULU:
 * npm install axios axios-cookiejar-support tough-cookie
 *
 * PEMAKAIAN:
 * node pinterest-cli.js              (mode interaktif)
 * node pinterest-cli.js kucing 20    (keyword dan jumlah gambar langsung)
 */

const axios = require('axios');
const { CookieJar } = require('tough-cookie');
const { wrapper } = require('axios-cookiejar-support');
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { execFile } = require('child_process');

const GALLERY_DIR = '/storage/emulated/0/Pictures/Pinterest';
const MAX_PAGES = 3;
const DEFAULT_COUNT = 10;
const MAX_COUNT = 50;
const PREFERRED_SIZES = ['orig', '736x', '474x', '236x', '170x'];
const UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36';

const c = {
    reset: '\x1b[0m',
    gray: '\x1b[90m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    white: '\x1b[37m',
    bold: '\x1b[1m',
    dim: '\x1b[2m'
};

const line = (char = '─', length = 58) => char.repeat(length);
const stamp = () => new Date().toLocaleTimeString('en-GB');
const log = (tag, color, message) => {
    console.log(`${c.gray}[${stamp()}]${c.reset} ${color}${tag.padEnd(8)}${c.reset} ${message}`);
};

function drawHeader() {
    console.log(`\n  ${c.red}${c.bold}┌${line()}┐${c.reset}`);
    console.log(`  ${c.red}${c.bold}│${c.reset}  ${c.white}${c.bold}PINTEREST IMAGE SCRAPER${c.reset}${' '.repeat(33)}${c.red}${c.bold}│${c.reset}`);
    console.log(`  ${c.red}${c.bold}│${c.reset}  ${c.gray}Simpan langsung ke galeri${c.reset}${' '.repeat(31)}${c.red}${c.bold}│${c.reset}`);
    console.log(`  ${c.red}${c.bold}└${line()}┘${c.reset}\n`);
}

function ask(rl, question) {
    return new Promise(resolve => rl.question(question, resolve));
}

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function safeName(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 30) || 'pin';
}

function getExtension(url) {
    try {
        const ext = path.extname(new URL(url).pathname).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) ? ext : '.jpg';
    } catch {
        return '.jpg';
    }
}

async function searchImages(keyword) {
    const jar = new CookieJar();
    const client = wrapper(axios.create({ jar, timeout: 30000 }));

    await client.get('https://id.pinterest.com/', { headers: { 'User-Agent': UA } });

    const cookies = await jar.getCookies('https://id.pinterest.com/');
    const csrfToken = cookies.find(cookie => cookie.key === 'csrftoken')?.value;
    if (!csrfToken) throw new Error('Gagal mendapatkan CSRF token dari session Pinterest.');

    const url = 'https://id.pinterest.com/resource/BaseSearchResource/get/';
    const encoded = encodeURIComponent(keyword);
    const payload = {
        source_url: `/search/pins/?q=${encoded}&rs=typed`,
        data: {
            options: {
                query: keyword,
                scope: 'pins',
                appliedProductFilters: '---',
                bookmarks: [],
                rs: 'typed'
            },
            context: {}
        }
    };
    const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'User-Agent': UA,
        'Accept': 'application/json, text/plain, */*',
        'Referer': `https://id.pinterest.com/search/pins/?q=${encoded}&rs=typed`,
        'X-CSRFToken': csrfToken,
        'X-Requested-With': 'XMLHttpRequest'
    };

    const found = new Set();
    let bookmark = null;

    for (let page = 1; page <= MAX_PAGES; page++) {
        if (bookmark) payload.data.options.bookmarks = [bookmark];

        const { data } = await client.post(url, payload, { headers });
        const results = data?.resource_response?.data?.results;
        if (!results || results.length === 0) break;

        for (const pin of results) {
            if (!pin.images) continue;
            for (const size of PREFERRED_SIZES) {
                if (pin.images[size]?.url) {
                    found.add(pin.images[size].url);
                    break;
                }
            }
        }

        log('HALAMAN', c.yellow, `Halaman ${page}/${MAX_PAGES} selesai, total ${found.size} gambar`);

        bookmark = data?.resource_response?.bookmark;
        if (!bookmark || bookmark === '-end-') break;
    }

    return { client, images: [...found] };
}

async function downloadImage(client, imageUrl, filePath) {
    const res = await client.get(imageUrl, {
        responseType: 'arraybuffer',
        headers: { 'User-Agent': UA }
    });
    const buffer = Buffer.from(res.data);
    if (buffer.length < 100) throw new Error('File terlalu kecil, kemungkinan rusak.');
    fs.writeFileSync(filePath, buffer);
}

function scanMedia(files) {
    return new Promise(resolve => {
        execFile('termux-media-scan', files, error => resolve(!error));
    });
}

(async () => {
    drawHeader();

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    let keyword = (process.argv[2] || '').trim();
    let count = parseInt(process.argv[3], 10);

    if (!keyword) {
        keyword = (await ask(rl, `  ${c.green}❯${c.reset} ${c.white}Keyword pencarian${c.reset} ${c.dim}(enter untuk batal)${c.reset}: `)).trim();
    }
    if (!keyword) {
        console.log(`\n  ${c.red}Keyword kosong. Proses dibatalkan.${c.reset}\n`);
        return rl.close();
    }

    if (!count) {
        const input = (await ask(rl, `  ${c.green}❯${c.reset} ${c.white}Jumlah gambar${c.reset} ${c.dim}(default ${DEFAULT_COUNT}, maks ${MAX_COUNT})${c.reset}: `)).trim();
        count = parseInt(input, 10) || DEFAULT_COUNT;
    }
    count = Math.min(Math.max(count, 1), MAX_COUNT);
    rl.close();

    console.log('');
    log('INFO', c.yellow, `Keyword  : ${keyword}`);
    log('INFO', c.yellow, `Jumlah   : ${count} gambar`);
    log('INFO', c.yellow, `Tujuan   : ${GALLERY_DIR}\n`);

    try {
        fs.mkdirSync(GALLERY_DIR, { recursive: true });
    } catch {
        log('FATAL', c.red, 'Gagal membuat folder galeri. Jalankan "termux-setup-storage" lalu izinkan akses penyimpanan.');
        return;
    }

    try {
        log('PROSES', c.yellow, 'Menghubungi Pinterest...');
        const { client, images } = await searchImages(keyword);

        if (images.length === 0) {
            log('GAGAL', c.red, 'Tidak ada gambar yang ditemukan untuk keyword tersebut.');
            return;
        }

        const selected = shuffle(images).slice(0, Math.min(count, images.length));
        log('PROSES', c.yellow, `Mengunduh ${selected.length} gambar acak...\n`);

        const prefix = `pin_${safeName(keyword)}_${Date.now()}`;
        const saved = [];

        for (let i = 0; i < selected.length; i++) {
            const fileName = `${prefix}_${i + 1}${getExtension(selected[i])}`;
            const filePath = path.join(GALLERY_DIR, fileName);
            try {
                await downloadImage(client, selected[i], filePath);
                saved.push(filePath);
                log('UNDUH', c.green, `[${i + 1}/${selected.length}] ${fileName}`);
            } catch (err) {
                log('LEWAT', c.red, `[${i + 1}/${selected.length}] Gagal: ${err.message}`);
            }
        }

        if (saved.length === 0) {
            log('GAGAL', c.red, 'Tidak ada gambar yang berhasil diunduh.');
            return;
        }

        log('PROSES', c.yellow, 'Memperbarui galeri...');
        const scanned = await scanMedia(saved);
        if (scanned) {
            log('GALERI', c.green, 'Galeri sudah diperbarui.');
        } else {
            log('INFO', c.yellow, 'Gambar sudah tersimpan. Kalau belum muncul di galeri, jalankan: pkg install termux-api');
        }

        console.log(`\n  ${c.green}${c.bold}${line()}${c.reset}`);
        console.log(`  ${c.green}${c.bold}SELESAI${c.reset}`);
        console.log(`  ${c.white}Tersimpan : ${saved.length} gambar${c.reset}`);
        console.log(`  ${c.white}Folder    : ${GALLERY_DIR}${c.reset}`);
        console.log(`  ${c.green}${c.bold}${line()}${c.reset}\n`);
    } catch (err) {
        log('FATAL', c.red, `Terjadi kesalahan: ${err.message}`);
    }
})();
