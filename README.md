<div align="center">

<br/>

<img src="assets/pinterest.svg" width="120" height="120" alt="Pinterest"/>

# Pinterest Image Scraper

**Plugin WhatsApp Bot untuk cari dan download gambar Pinterest**

Ketik keyword, bot mencari gambar di Pinterest, lalu mengirim hasilnya sebagai album ke WhatsApp. Berbasis Baileys, tanpa perlu update cookie manual.

<br/>

<img src="https://img.shields.io/badge/Node.js-16%2B-E60023?style=flat-square&logo=nodedotjs&logoColor=E60023&labelColor=FFFFFF" alt="Node.js"/>
<img src="https://img.shields.io/badge/JavaScript-CJS%20%7C%20ESM-E60023?style=flat-square&logo=javascript&logoColor=E60023&labelColor=FFFFFF" alt="Module"/>
<a href="https://github.com/WhiskeySockets/Baileys"><img src="https://img.shields.io/badge/Baileys-WhatsApp-E60023?style=flat-square&logo=whatsapp&logoColor=E60023&labelColor=FFFFFF" alt="Baileys"/></a>
<img src="https://img.shields.io/badge/HTTP-Axios-E60023?style=flat-square&logo=axios&logoColor=E60023&labelColor=FFFFFF" alt="Axios"/>

<br/>

<img src="https://img.shields.io/badge/Scrape-50%20Gambar-E60023?style=flat-square&logo=pinterest&logoColor=E60023&labelColor=FFFFFF" alt="Scrape"/>
<img src="https://img.shields.io/badge/Kirim-Album%2010%20Acak-E60023?style=flat-square&logo=whatsapp&logoColor=E60023&labelColor=FFFFFF" alt="Album"/>
<img src="https://img.shields.io/badge/Cookie-Jar%20Otomatis-E60023?style=flat-square&logo=cookiecutter&logoColor=E60023&labelColor=FFFFFF" alt="CookieJar"/>
<img src="https://img.shields.io/badge/Owner%20%26%20Premium-Bebas%20Limit-E60023?style=flat-square&logo=patreon&logoColor=E60023&labelColor=FFFFFF" alt="Owner dan Premium"/>

<br/>

<img src="https://img.shields.io/npm/v/axios?style=flat-square&label=axios&logo=npm&logoColor=E60023&labelColor=FFFFFF&color=E60023" alt="axios"/>
<img src="https://img.shields.io/npm/v/axios-cookiejar-support?style=flat-square&label=axios-cookiejar-support&logo=npm&logoColor=E60023&labelColor=FFFFFF&color=E60023" alt="axios-cookiejar-support"/>
<img src="https://img.shields.io/npm/v/tough-cookie?style=flat-square&label=tough-cookie&logo=npm&logoColor=E60023&labelColor=FFFFFF&color=E60023" alt="tough-cookie"/>

<br/><br/>

<a href="#fitur">Fitur</a> ·
<a href="#cara-kerja">Cara Kerja</a> ·
<a href="#persyaratan">Persyaratan</a> ·
<a href="#instalasi">Instalasi</a> ·
<a href="#faq">FAQ</a> ·
<a href="#kontak">Kontak</a>

<br/><br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:E60023,50:FFB3BE,100:E60023&height=3" width="100%"/>

</div>

<br/>

## Fitur

<table width="100%">
<tr>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/pinterest/E60023" width="34" height="34" alt="Cari via Keyword"/><br/>
<b>Cari via Keyword</b><br/>
<sub>Cari gambar Pinterest lewat keyword apa saja</sub>
</td>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/unsplash/E60023" width="34" height="34" alt="50 Gambar"/><br/>
<b>50 Gambar</b><br/>
<sub>Diambil dari beberapa halaman Pinterest</sub>
</td>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/whatsapp/E60023" width="34" height="34" alt="Album 10 Acak"/><br/>
<b>Album 10 Acak</b><br/>
<sub>10 gambar dipilih acak, dikirim sebagai album</sub>
</td>
</tr>
<tr>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/cookiecutter/E60023" width="34" height="34" alt="CookieJar Otomatis"/><br/>
<b>CookieJar Otomatis</b><br/>
<sub>Tidak perlu update cookie manual</sub>
</td>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/patreon/E60023" width="34" height="34" alt="Owner dan Premium"/><br/>
<b>Owner & Premium</b><br/>
<sub>Bebas limit. User biasa tetap kena limit harian</sub>
</td>
<td width="33%" valign="top" align="center">
<img src="https://cdn.simpleicons.org/javascript/E60023" width="34" height="34" alt="CJS dan ESM"/><br/>
<b>CJS & ESM</b><br/>
<sub>Mendukung <code>require()</code> dan <code>import</code></sub>
</td>
</tr>
</table>

**Contoh keyword**

| Keyword |
| :-- |
| `hidup jokowi` |
| `bu puan cantik` |
| `fufufafa` |

## Cara Kerja

| Langkah | Proses |
| :-: | :-- |
| 1 | User mengirim command plugin diikuti keyword pencarian |
| 2 | Bot mengecek limit, kecuali untuk Owner dan Premium |
| 3 | Plugin meminta beberapa halaman Pinterest dengan CookieJar otomatis |
| 4 | 50 gambar dikumpulkan dari hasil pencarian |
| 5 | 10 gambar dipilih secara acak |
| 6 | Hasilnya dikirim ke WhatsApp sebagai album (multiple images) |

## Persyaratan

| Kebutuhan | Keterangan |
| :-- | :-- |
| **Baileys** | Bot WhatsApp harus berbasis Baileys |
| **Node.js 16+** | Versi minimum yang didukung |
| **Modul** | **CommonJS (CJS)** dengan `require()`, atau **ES Module (ESM)** dengan `import` |

## Instalasi

**1. Salin plugin**

Copy file `pinterest.js` ke folder `plugins` bot kamu.

```text
plugins/
└── pinterest.js
```

**2. Install dependensi**

```bash
npm install axios axios-cookiejar-support tough-cookie
```

| Package | Fungsi |
| :-- | :-- |
| `axios` | HTTP client |
| `axios-cookiejar-support` | Bridge Axios + Cookie Jar |
| `tough-cookie` | Cookie jar handler |

**3. Restart bot**

Restart bot kamu supaya plugin terbaca.

> [!NOTE]
> Sesuaikan dengan struktur bot kalian masing-masing. Plugin mendukung CommonJS (`require()`) dan ES Module (`import`), jadi pakai versi yang cocok dengan bot kamu.

## FAQ

<details>
<summary><b>Plugin tidak terbaca</b></summary>
<br/>
Pastikan file <code>pinterest.js</code> ada di folder <code>plugins</code>, lalu restart bot. Cek juga apakah struktur bot kamu sesuai dengan yang dipakai plugin.
</details>

<details>
<summary><b>Error Cannot find module</b></summary>
<br/>

```bash
npm install axios axios-cookiejar-support tough-cookie
```

Pastikan install di folder bot.

</details>

<details>
<summary><b>Limit habis</b></summary>
<br/>
User biasa kena limit harian. Owner dan Premium bebas limit.
</details>

<details>
<summary><b>Bot memakai ES Module</b></summary>
<br/>
Plugin mendukung <code>import</code>, jadi pakai versi yang cocok dengan modul bot kamu.
</details>

## Struktur

```text
.
├── assets/
│   └── pinterest.svg
├── plugins/
│   └── pinterest.js
└── README.md
```

## Tech Stack

<div align="center">

<img src="https://cdn.simpleicons.org/nodedotjs/5FA04E" width="44" height="44" alt="Node.js" title="Node.js"/>&nbsp;&nbsp;&nbsp;<img src="https://cdn.simpleicons.org/javascript/F7DF1E" width="44" height="44" alt="JavaScript" title="JavaScript"/>&nbsp;&nbsp;&nbsp;<img src="https://cdn.simpleicons.org/whatsapp/25D366" width="44" height="44" alt="Baileys (WhatsApp)" title="Baileys (WhatsApp)"/>&nbsp;&nbsp;&nbsp;<img src="https://cdn.simpleicons.org/axios/5A29E4" width="44" height="44" alt="Axios" title="Axios"/>&nbsp;&nbsp;&nbsp;<img src="https://cdn.simpleicons.org/pinterest/E60023" width="44" height="44" alt="Pinterest" title="Pinterest"/>

<sub>Node.js · JavaScript · Baileys · Axios · Pinterest</sub>

<br/><br/>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:E60023,50:FFB3BE,100:E60023&height=3" width="100%"/>

<br/>

## Kontak

**Hubungi Saya** · KyuuXzry

<a href="https://kyuudev.my.id"><img src="https://img.shields.io/badge/Website-kyuudev.my.id-E60023?style=flat-square&logo=googlechrome&logoColor=E60023&labelColor=FFFFFF" alt="Website"/></a>
<a href="https://wa.me/628567126744"><img src="https://img.shields.io/badge/WhatsApp-Hubungi-E60023?style=flat-square&logo=whatsapp&logoColor=E60023&labelColor=FFFFFF" alt="WhatsApp"/></a>
<a href="https://instagram.com/rissxzry_"><img src="https://img.shields.io/badge/Instagram-Follow-E60023?style=flat-square&logo=instagram&logoColor=E60023&labelColor=FFFFFF" alt="Instagram"/></a>
<a href="https://www.linkedin.com/in/rizki-handayani-22068538b"><img src="https://img.shields.io/badge/LinkedIn-Connect-E60023?style=flat-square&logo=linkedin&logoColor=E60023&labelColor=FFFFFF" alt="LinkedIn"/></a>
<a href="mailto:rzkhandayni.id@gmail.com"><img src="https://img.shields.io/badge/Email-Kirim%20Email-E60023?style=flat-square&logo=gmail&logoColor=E60023&labelColor=FFFFFF" alt="Email"/></a>
<a href="https://github.com/kyuuXzry"><img src="https://img.shields.io/badge/GitHub-kyuuXzry-E60023?style=flat-square&logo=github&logoColor=E60023&labelColor=FFFFFF" alt="GitHub"/></a>

</div>
