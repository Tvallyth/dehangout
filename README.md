<div align="center">

<img src="public/readme-banner.svg" alt="De Windmolen — Negeri Kincir Angin" width="100%" />

# De Windmolen

**Showcase poster interaktif tentang Belanda — negeri kincir angin, kanal, tulip, dan polder.**

Poster Delft, film 3D Kinderdijk, dan dua puluh bab animasi scroll
dalam satu alur film. Tanpa unsur jual beli.

[![Live Preview](https://img.shields.io/badge/Live_Preview-by.stylish.my.id-f36c21?style=flat-square)](https://by.stylish.my.id)
[![License: MIT](https://img.shields.io/badge/License-MIT-21468b?style=flat-square)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=flat-square&logo=three.js)](https://threejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![GitHub stars](https://img.shields.io/github/stars/Tvallyth/dehangout?style=flat-square&color=f36c21)](https://github.com/Tvallyth/dehangout/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Tvallyth/dehangout?style=flat-square&color=21468b)](https://github.com/Tvallyth/dehangout/forks)
[![Last commit](https://img.shields.io/github/last-commit/Tvallyth/dehangout?style=flat-square&color=2e7d4f)](https://github.com/Tvallyth/dehangout/commits/main)

**[Buka live preview →](https://by.stylish.my.id)**

[![TikTok](https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tvallyth/dehangout)
[![Website](https://img.shields.io/badge/Website-f36c21?style=for-the-badge&logo=googlechrome&logoColor=white)](https://by.stylish.my.id)

<sub>Created by **De Vyc.jq**</sub>

</div>

---

## Daftar Isi

- [Preview](#preview)
- [Fitur](#fitur)
- [Bab Perjalanan](#bab-perjalanan)
- [Tech Stack](#tech-stack)
- [Arsitektur](#arsitektur)
- [Quick Start](#quick-start)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Performa & Aksesibilitas](#performa--aksesibilitas)
- [Palet Warna](#palet-warna)
- [Kredit Foto](#kredit-foto)
- [Lisensi](#lisensi)

---

## Preview

<div align="center">

<a href="https://by.stylish.my.id">
  <img src="public/og.jpg" alt="Preview De Windmolen — poster Delft dan kincir angin Kinderdijk" width="100%" />
</a>

**[https://by.stylish.my.id](https://by.stylish.my.id)**

</div>

Situs ini **mobile-first** — buka di HP untuk rasa terbaiknya. Scroll
pelan-pelan dari poster pembuka sampai ombak penutup, dan geser kincir
3D-nya dengan jari.

## Fitur

- **Dua puluh bab animasi scroll** — morph rontgen, wipe satu bingkai,
  kipas kartu pos 3D, manifesto kata demi kata, rute sepeda tergambar,
  exploded view kincir, empat musim berganti di tempat, dan lainnya.
- **Film 3D Kinderdijk** — kincir prosedural Three.js: badan batu
  bertekstur, atap jerami, sail lattice berputar, matahari senja,
  bayangan lembut, kanal beriak, rumah kanal, perahu bergoyang, dan
  ladang tulip *instanced*. Scroll menjadi kamera orbit; geser
  horizontal untuk memutar.
- **Aktor piring Delft** — besar di hero, parkir di luar layar selama
  bab tengah sehingga tidak pernah menimpa teks, lalu tumbuh lagi di
  atas ombak penutup.
- **Smooth scroll** — Lenis dan GSAP ScrollTrigger dalam satu ticker
  terpadu, sentuh native di mobile, scrub pendek agar animasi tidak
  tertinggal di belakang jari.
- **Kualitas adaptif** — resolusi dan detail 3D turun otomatis saat
  frame melambat; render berhenti saat bab 3D di luar layar.
- **Navigasi yang tidak menghalangi** — garis progres tipis di atas dan
  label bab kecil di bawah, keduanya di luar jalur konten.
- **Foto nyata warna asli** — kanal Amsterdam, ladang tulip Keukenhof,
  Giethoorn, dan Kinderdijk, tanpa duotone.

## Bab Perjalanan

| # | Bab | Isi |
| ---: | --- | --- |
| 01 | Loader | Bilah kincir berputar cepat, melambat, tidak pernah berhenti — membuka seperti iris |
| 02 | Poster Delft | Tipografi raksasa berlapis dan piring Delft berisi adegan senja hidup |
| 03 | Film 3D Kinderdijk | Kincir 3D realistis; scroll jadi kamera orbit, geser untuk memutar |
| 04 | Kanal Amsterdam | Foto nyata dengan shimmer cahaya dan riak air |
| 05 | Keukenhof | Ladang tulip *full-bleed* warna asli |
| 06 | Giethoorn | Desa tanpa jalan raya dengan 176 jembatan kayu |
| 07 | Angka Angin | 38 km/jam, garis radial, judul scrub redup menjadi terang |
| 08 | Rontgen Kincir | Morph siluet tembus pandang menjadi berwarna |
| 09 | Wipe | Kanal Amsterdam berganti ladang tulip dalam satu bingkai |
| 10 | Kipas Kartu Pos | Tumpukan kartu membuka seperti kipas 3D |
| 11 | Banner Kinderdijk | Objek raksasa melintasi tipografi berlawanan arah |
| 12 | Panel Statistik | *Clip-expand* horizontal dari tengah |
| 13 | Manifesto Polder | Kata demi kata menyala mengikuti scroll |
| 14 | NEDERLAND | Tipografi *outline* raksasa tertutup foto |
| 15 | Cascade | Siang jadi malam dalam strip foto diagonal |
| 16 | Polder Air Naik | Permukaan laut naik melewati tanah −6,7 m |
| 17 | Fietsroute | Rute sepeda enam kota tergambar mengikuti scroll |
| 18 | Exploded View | Kincir dibongkar: atap, sail, roda gigi, badan |
| 19 | Empat Musim | Semi tulip, panas, gugur, salju — berganti di tempat |
| 20 | Galeri Polder | Editorial asimetris dengan zoom scrub |
| 21 | Ombak Penutup | Logo bulat tumbuh di atas ombak berlapis |

## Tech Stack

| Teknologi | Versi | Peran |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | 16 | App Router, fondasi produksi |
| [React](https://react.dev) | 19 | Komponen UI |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling mobile-first |
| [Three.js](https://threejs.org) | 0.188 | Film 3D Kinderdijk prosedural, *lazy load* |
| [GSAP ScrollTrigger](https://gsap.com/scrolltrigger) | 3 | Scrub, parallax, reveal |
| [Lenis](https://lenis.darkroom.engineering) | 1 | Smooth scroll |
| [Vercel](https://vercel.com) | — | Deployment produksi |

## Arsitektur

```text
dehangout/
├── app/
│   ├── globals.css          # Token warna Belanda dan gaya global
│   ├── icon.svg             # Favicon kincir angin
│   ├── layout.tsx           # Metadata, Open Graph, font
│   └── page.tsx             # Poster hero, poster foto, penutup
├── components/
│   ├── Chapters.tsx         # Bab animasi: rontgen, wipe, kipas, …
│   ├── DelftPlate.tsx       # Aktor piring Delft
│   ├── Loader.tsx           # Loader kincir membuka seperti iris
│   ├── Progress.tsx         # Bar progres atas dan label bab bawah
│   ├── SmoothScroll.tsx     # Lenis + GSAP dalam satu ticker
│   ├── WaveFinale.tsx       # Ombak penutup berlapis
│   ├── Windmill3D.tsx       # Film 3D Kinderdijk (Three.js)
│   └── adaptiveQuality.ts   # Kualitas 3D adaptif per frame
├── public/
│   ├── og.jpg               # Gambar Open Graph / preview
│   ├── photos/              # Foto nyata (kredit di bawah)
│   └── readme-banner.svg    # Banner README
├── LICENSE
└── README.md
```

Prinsip geraknya sederhana: animasi hanya memakai `transform`,
`opacity`, dan `clip-path`; pin memakai *sticky* CSS seperlunya;
bab 3D dimuat malas dan berhenti render saat tidak terlihat.

## Quick Start

Prasyarat: **Node.js ≥ 20.9** dan npm. Tidak ada environment
variable yang dibutuhkan.

```bash
git clone https://github.com/Tvallyth/dehangout.git
cd dehangout
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Scripts

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Pemeriksaan tipe TypeScript |

## Deployment

Import repo ini di [Vercel](https://vercel.com) — framework terdeteksi
otomatis sebagai Next.js, tanpa environment variable tambahan.

Versi live saat ini: **[by.stylish.my.id](https://by.stylish.my.id)**.

## Performa & Aksesibilitas

- **Mobile-first** — tata letak, jarak pin, dan skala tipografi
  dirancang untuk layar HP terlebih dahulu.
- **Animasi murah** — hanya `transform` / `opacity` / `clip-path`,
  tanpa filter atau blend di jalur gerak.
- **3D adaptif** — DPR dibatasi di mobile dan kualitas turun otomatis
  saat frame melambat; bab 3D berhenti render di luar layar dan saat
  tab tersembunyi.
- **Lazy load** — Three.js baru dimuat saat bab 3D mendekati viewport,
  dengan foto Kinderdijk sebagai fallback.
- **Kontras dan keterbacaan** — teks tidak pernah tertimpa aktor
  piring maupun label progres; area aman (*safe-area*) dihormati.

## Palet Warna

Perpaduan warna Belanda, dipakai disiplin: krem dan kobalt Delft
dominan, oranye Koningsdag sebagai aksen, warna lain hanya garis dan
titik kecil.

| Warna | Hex | Asal |
| --- | --- | --- |
| Oranye Koningsdag | `#f36c21` | Hari Raja |
| Kobalt Delft | `#21468b` | Keramik Delft / biru bendera |
| Merah Bendera | `#ae1c28` | Bendera Belanda |
| Hijau Polder | `#2e7d4f` | Tanah polder |
| Kuning Tulip | `#f2c230` | Tulip dan keju |

## Kredit Foto

Foto di `public/photos/` tetap milik fotografer/pemiliknya
masing-masing; kredit juga tampil di halaman.

| Foto | Kredit |
| --- | --- |
| Kanal Amsterdam | Cup of Jo |
| Keukenhof | Tusk Travel |
| Giethoorn | Wine Traveler |
| Kinderdijk | Kredit tampil di halaman |

## Lisensi

Kode berlisensi [MIT](LICENSE) — bebas dipakai, diubah, dan
disebarluaskan. Foto tetap milik pemiliknya seperti di atas.

---

<div align="center">

**Tot ziens.**

[![TikTok](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white)](https://www.tiktok.com)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=flat-square&logo=youtube&logoColor=white)](https://www.youtube.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Tvallyth/dehangout)
[![Website](https://img.shields.io/badge/Website-f36c21?style=flat-square&logo=googlechrome&logoColor=white)](https://by.stylish.my.id)

[by.stylish.my.id](https://by.stylish.my.id) · [github.com/Tvallyth/dehangout](https://github.com/Tvallyth/dehangout)

Made with Next.js, Three.js, GSAP, and Lenis.

**Copyright © 2026 De Vyc.jq. All rights reserved.**

<sub>© 2026 De Vyc.jq — De Windmolen, negeri kincir angin.</sub>

</div>
