<p align="center">
  <img src="public/readme-banner.svg" alt="De Windmolen — Negeri Kincir Angin" width="100%" />
</p>

<h1 align="center">🇳🇱 De Windmolen</h1>

<p align="center">
  <strong>Showcase poster interaktif tentang Belanda — negeri kincir angin, kanal, tulip, dan polder.</strong><br/>
  Tanpa unsur jual beli. Murni poster hidup yang bisa di-scroll seperti film.
</p>

<p align="center">
  <a href="https://by.stylish.my.id"><img alt="Live Preview" src="https://img.shields.io/badge/🌐_LIVE_PREVIEW-by.stylish.my.id-f36c21?style=for-the-badge" /></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-21468b?style=for-the-badge" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-3D-2e7d4f?style=for-the-badge&logo=three.js" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

<p align="center">
  🟠 Oranye Koningsdag &nbsp;·&nbsp; 🔵 Kobalt Delft &nbsp;·&nbsp; 🔴⚪🔵 Merah–Putih–Biru &nbsp;·&nbsp; 🟢 Hijau Polder &nbsp;·&nbsp; 🟡 Kuning Tulip
</p>

---

## 👀 Preview Web

### 👉 **[https://by.stylish.my.id](https://by.stylish.my.id)** 👈

Buka di HP untuk rasa terbaiknya — situs ini **mobile-first**. Scroll pelan-pelan dari atas sampai ombak penutup, dan geser kincir 3D-nya pakai jari.

| Bab | Isi |
| --- | --- |
| 🌀 Loader | Bilah kincir berputar cepat, melambat, tidak pernah berhenti — membuka seperti iris |
| 🍽️ Poster Delft | Tipografi raksasa berlapis + piring Delft berisi adegan senja hidup |
| 🎬 Film 3D Kinderdijk | Kincir 3D realistis, scroll jadi kamera orbit, geser horizontal untuk memutar |
| 🚤 Kanal Amsterdam | Foto nyata, shimmer cahaya, riak air |
| 🌷 Keukenhof | Ladang tulip full-bleed warna asli |
| 🏡 Giethoorn | Desa tanpa jalan raya, 176 jembatan kayu |
| 💨 Angka Angin | 38 km/jam, garis radial, judul scrub redup → terang |
| 🩻 Rontgen Kincir | Morph siluet tembus pandang → berwarna |
| 🎞️ Wipe | Kanal Amsterdam berganti ladang tulip dalam satu bingkai |
| 🃏 Kipas Kartu Pos | Tumpukan kartu membuka seperti kipas 3D |
| 🏳️ Banner Kinderdijk | Objek raksasa melintasi tipografi berlawanan arah |
| 📊 Panel Statistik | Clip-expand horizontal dari tengah |
| 📜 Manifesto Polder | Kata demi kata menyala mengikuti scroll |
| 🔤 NEDERLAND | Tipografi outline raksasa tertutup foto |
| 🌅 Cascade | Siang jadi malam, strip foto diagonal |
| 🌊 Polder Air Naik | Laut naik melewati tanah −6,7 m |
| 🚲 Fietsroute | Rute sepeda 6 kota tergambar mengikuti scroll |
| 🔧 Exploded View | Kincir dibongkar: atap, sail, roda gigi, badan |
| 🍂 Empat Musim | Semi tulip → panas → gugur → salju, berganti di tempat |
| 🖼️ Galeri Polder | Editorial asimetris, zoom scrub |
| 🌊 Ombak Penutup | Logo bulat tumbuh di atas ombak berlapis |

## ✨ Fitur & Animasi

- **Banyak animasi, tetap smooth** — scrub pendek, pin hemat (sticky CSS), animasi hanya `transform` / `opacity` / `clip-path`
- **Smooth scroll** Lenis + GSAP ScrollTrigger, sentuh native di mobile
- **3D realistis** Three.js: badan batu bertekstur, atap jerami, sail lattice berputar, matahari senja, bayangan lembut, kanal beriak, rumah kanal, perahu bergoyang, ladang tulip instanced
- **Kualitas adaptif** — DPR dan detail 3D turun otomatis saat frame melambat; render berhenti saat di luar layar
- **Aktor piring Delft** — besar di hero, parkir di luar layar selama bab tengah (tidak pernah menimpa teks), tumbuh lagi di penutup
- **Bar progres atas + label bab bawah** — tidak menghalangi konten
- **Palet Belanda sendiri** — oranye Koningsdag `#f36c21`, kobalt Delft `#21468b`, merah bendera `#ae1c28`, hijau polder `#2e7d4f`, kuning tulip `#f2c230`, krem
- **Foto nyata warna asli** untuk kanal, tulip, Kinderdijk, dan Giethoorn

## 🧱 Stack

| Teknologi | Peran |
| --- | --- |
| **Next.js 16 + React 19 + TypeScript** | App Router, fondasi produksi |
| **Tailwind CSS 4** | Styling mobile-first |
| **Three.js** | Film 3D Kinderdijk prosedural, lazy load |
| **GSAP ScrollTrigger** | Scrub, parallax, reveal |
| **Lenis** | Smooth scroll |
| **Vercel** | Deploy produksi |

## 🚀 Menjalankan Lokal

```bash
npm install
npm run dev        # http://localhost:3000
```

Verifikasi:

```bash
npm run lint
npm run typecheck
npm run build
npm run start      # jalankan hasil build
```

Butuh Node.js ≥ 20.9. Tanpa environment variable tambahan.

## 🗂️ Struktur

```text
dehangout/
├── app/
│   ├── globals.css        # token warna Belanda + gaya global
│   ├── icon.svg           # favicon kincir
│   ├── layout.tsx
│   └── page.tsx           # poster hero + poster foto + penutup
├── components/
│   ├── Chapters.tsx       # bab-bab animasi (rontgen, wipe, kipas, …)
│   ├── DelftPlate.tsx     # aktor piring Delft
│   ├── Loader.tsx         # loader kincir iris
│   ├── Progress.tsx       # bar atas + label bab bawah
│   ├── SmoothScroll.tsx   # Lenis + GSAP ticker terpadu
│   ├── WaveFinale.tsx     # ombak penutup
│   ├── Windmill3D.tsx     # film 3D Kinderdijk (Three.js)
│   └── adaptiveQuality.ts # kualitas 3D adaptif
└── public/
    ├── photos/            # foto nyata (kredit di bawah)
    └── readme-banner.svg  # banner README ini
```

## ☁️ Deploy

Import repo ini di [Vercel](https://vercel.com) — framework terdeteksi otomatis sebagai Next.js, tanpa environment variable tambahan. Versi live saat ini: **[by.stylish.my.id](https://by.stylish.my.id)**.

## 📸 Kredit Foto

Foto di `public/photos/` tetap milik fotografer/pemiliknya masing-masing, kredit juga tampil di halaman:

- Kanal Amsterdam — **Cup of Jo**
- Keukenhof — **Tusk Travel**
- Giethoorn — **Wine Traveler**
- Kinderdijk — kredit tampil di halaman

## 📄 Lisensi

[MIT](LICENSE) — bebas dipakai, diubah, dan disebarluaskan. Foto tetap milik pemiliknya seperti di atas.

---

<p align="center">
  <strong>Tot ziens! 🇳🇱</strong><br/>
  <a href="https://by.stylish.my.id">by.stylish.my.id</a>
</p>
