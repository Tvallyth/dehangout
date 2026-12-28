"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Bab-bab banyak versi sebelum reset, dibangun ulang + dipoles:
   pin hemat (sticky CSS, bukan pin GSAP bertumpuk), scrub pendek 0.4,
   transform/opacity/clip saja. Palet Belanda: oranye Koningsdag,
   kobalt Delft, merah-putih-biru bendera, hijau polder, kuning tulip. */

const scrub = (trigger: Element, extra: object = {}) => ({
  trigger, start: "top bottom", end: "bottom top", scrub: 0.4, ...extra,
});

export default function Chapters() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      // angka angin + garis radial
      gsap.fromTo(q(".wind-num"), { scale: 0.72, opacity: 0.25 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: scrub(q(".ch-wind")[0]) });
      gsap.fromTo(q(".wind-rays"), { rotate: -24, opacity: 0.25 }, { rotate: 24, opacity: 0.9, ease: "none", scrollTrigger: scrub(q(".ch-wind")[0]) });
      gsap.fromTo(q(".scrub-title"), { opacity: 0.18, y: 26 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: q(".ch-wind")[0], start: "top 82%", end: "top 34%", scrub: 0.4 } });
      // morph rontgen -> berwarna (clip scan)
      gsap.fromTo(q(".morph-color"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none", scrollTrigger: { trigger: q(".ch-morph")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      gsap.fromTo(q(".morph-scan"), { left: "0%" }, { left: "100%", ease: "none", scrollTrigger: { trigger: q(".ch-morph")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      gsap.fromTo(q(".morph-cap-b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: q(".ch-morph")[0], start: "center center", end: "bottom bottom", scrub: 0.4 } });
      gsap.to(q(".morph-cap-a"), { opacity: 0, y: -18, ease: "none", scrollTrigger: { trigger: q(".ch-morph")[0], start: "top top", end: "center center", scrub: 0.4 } });
      // wipe kanal -> tulip
      gsap.fromTo(q(".wipe-top"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", ease: "none", scrollTrigger: { trigger: q(".ch-wipe")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      gsap.fromTo(q(".wipe-knob"), { left: "100%" }, { left: "0%", ease: "none", scrollTrigger: { trigger: q(".ch-wipe")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      // kipas kartu pos
      q(".fan-card").forEach((el, i) => {
        gsap.fromTo(el, { rotate: 0, x: 0, y: 30 }, { rotate: (i - 1.5) * 7, x: (i - 1.5) * 22, y: Math.abs(i - 1.5) * 16, ease: "none", scrollTrigger: { trigger: q(".ch-fan")[0], start: "top 78%", end: "center center", scrub: 0.4 } });
      });
      // ghost frames + banner berlawanan
      q(".ghost").forEach((el, i) => {
        gsap.fromTo(el, { x: -70 - i * 26, y: 50 + i * 18 }, { x: 70 + i * 26, y: -50 - i * 18, ease: "none", scrollTrigger: scrub(q(".ch-ghost")[0]) });
      });
      gsap.fromTo(q(".banner-a"), { xPercent: 2 }, { xPercent: -22, ease: "none", scrollTrigger: scrub(q(".ch-ghost")[0]) });
      gsap.fromTo(q(".banner-b"), { xPercent: -22 }, { xPercent: 2, ease: "none", scrollTrigger: scrub(q(".ch-ghost")[0]) });
      // panel statistik clip-expand
      gsap.fromTo(q(".stats-panel"), { clipPath: "inset(0 46% 0 46%)" }, { clipPath: "inset(0 0% 0 0%)", ease: "none", scrollTrigger: { trigger: q(".ch-stats")[0], start: "top 80%", end: "top 30%", scrub: 0.4 } });
      // manifesto kata demi kata
      gsap.fromTo(q(".mani-word"), { opacity: 0.14 }, { opacity: 1, stagger: 0.06, ease: "none", scrollTrigger: { trigger: q(".ch-mani")[0], start: "top 78%", end: "bottom 62%", scrub: 0.4 } });
      gsap.fromTo(q(".mani-rays"), { rotate: 0 }, { rotate: 40, ease: "none", scrollTrigger: scrub(q(".ch-mani")[0]) });
      // NEDERLAND outline di belakang foto
      gsap.fromTo(q(".ned-text"), { xPercent: 4 }, { xPercent: -14, ease: "none", scrollTrigger: scrub(q(".ch-ned")[0]) });
      gsap.fromTo(q(".ned-photo"), { y: 56, scale: 1.06 }, { y: -36, scale: 1, ease: "none", scrollTrigger: scrub(q(".ch-ned")[0]) });
      // cascade siang -> malam
      q(".cascade-strip").forEach((el, i) => {
        gsap.fromTo(el, { y: 90 + i * 34, opacity: 0.35 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: q(".ch-cascade")[0], start: "top 82%", end: "center 42%", scrub: 0.4 } });
      });
      gsap.fromTo(q(".cascade-night"), { opacity: 0 }, { opacity: 0.25, ease: "none", scrollTrigger: { trigger: q(".ch-cascade")[0], start: "top 55%", end: "bottom 72%", scrub: 0.4 } });
      // polder air naik (sticky)
      gsap.fromTo(q(".polder-water"), { yPercent: 78 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: q(".ch-polder")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      gsap.fromTo(q(".polder-cap-b"), { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: q(".ch-polder")[0], start: "center center", end: "bottom bottom", scrub: 0.4 } });
      // fietsroute: garis tergambar + sepeda meluncur
      const path = q(".route-path")[0] as unknown as SVGPathElement | undefined;
      if (path) {
        const len = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: q(".ch-route")[0], start: "top 76%", end: "bottom 70%", scrub: 0.4 } });
      }
      gsap.fromTo(q(".route-bike"), { left: "4%", top: "72%" }, { left: "88%", top: "18%", ease: "none", scrollTrigger: { trigger: q(".ch-route")[0], start: "top 76%", end: "bottom 70%", scrub: 0.4 } });
      q(".route-city").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0.25, scale: 0.8 }, { opacity: 1, scale: 1, ease: "none", scrollTrigger: { trigger: q(".ch-route")[0], start: `top ${76 - i * 6}%`, end: `top ${58 - i * 6}%`, scrub: 0.4 } });
      });
      // exploded view (sticky): bagian terpisah
      const parts: Array<[string, number, number]> = [[".ex-roof", 0, -92], [".ex-sails", -86, -46], [".ex-gear", 86, -20], [".ex-body", 0, 62]];
      parts.forEach(([sel, x, y]) => {
        gsap.fromTo(q(sel), { x: 0, y: 0 }, { x, y, ease: "none", scrollTrigger: { trigger: q(".ch-exploded")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      });
      q(".ex-cap").forEach((el, i) => {
        gsap.fromTo(el, { opacity: i === 0 ? 1 : 0.45 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: q(".ch-exploded")[0], start: `top ${-i * 18}%`, end: `top ${-18 - i * 18}%`, scrub: 0.4 } });
      });
      // musim berganti di tempat (sticky)
      q(".season-layer").forEach((el, i) => {
        if (i === 0) return;
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: q(".ch-season")[0], start: `top ${-(i - 1) * 55}%`, end: `top ${-i * 55}%`, scrub: 0.4 } });
      });
      gsap.fromTo(q(".season-ribbon"), { xPercent: 0 }, { xPercent: -56, ease: "none", scrollTrigger: { trigger: q(".ch-season")[0], start: "top top", end: "bottom bottom", scrub: 0.4 } });
      // galeri asimetris zoom scrub
      q(".gal-img").forEach((el) => {
        gsap.fromTo(el, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: scrub(el as Element) });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const mani = "Negeri ini tidak diberi tanah. Tanahnya dipinjam dari laut, dijaga angin, dan dibayar dengan kerja setiap hari.".split(" ");

  return (
    <div ref={root}>
      {/* ANGKA ANGIN */}
      <section id="angin-38" className="ch-wind relative flex min-h-[112svh] flex-col items-center justify-center overflow-hidden bg-delft-950 px-6 py-24 text-center text-paper">
        <div className="wind-rays pointer-events-none absolute top-1/2 left-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60" aria-hidden="true"
          style={{ background: "repeating-conic-gradient(from 0deg, rgba(245,154,60,0.13) 0deg 1.2deg, transparent 1.2deg 9deg)" }} />
        <p data-reveal className="relative text-[0.7rem] font-bold tracking-[0.3em] uppercase">Kecepatan angin pesisir</p>
        <h2 className="scrub-title font-display relative mt-3 text-[13vw] leading-[0.95] font-black sm:text-8xl">Anginnya <em className="text-oranje-soft">serius.</em></h2>
        <p className="wind-num font-display relative mt-6 text-[27vw] leading-[1.12] pt-6 font-black tracking-tighter text-paper sm:text-[15rem]">38<span className="text-[0.22em] tracking-normal text-oranje"> KM/JAM</span></p>
        <p data-reveal className="relative mt-4 max-w-md text-paper/85">Cukup untuk memutar sail seberat truk — dan memompa satu polder kering.</p>
      </section>

      {/* MORPH RONTGEN */}
      <section id="rontgen" className="ch-morph relative h-[210svh] bg-cream">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden px-6 py-14 sm:px-12">
          <p className="text-[0.7rem] font-bold tracking-[0.3em] text-blauw uppercase">Rontgen kincir</p>
          <h2 className="font-display mt-2 text-[11vw] leading-[0.95] font-black text-blauw sm:text-7xl">Dilihat dari <em className="text-oranje">dalam.</em></h2>
          <div className="relative mx-auto mt-5 aspect-[4/3] w-full max-w-5xl overflow-hidden border-[3px] border-blauw sm:aspect-[16/9]">
            <Image src="/photos/kinderdijk.jpg" alt="Kincir Kinderdijk versi rontgen" fill sizes="90vw" className="object-cover grayscale contrast-125 brightness-110" style={{ filter: "grayscale(1) contrast(1.25) brightness(1.12) sepia(0.4) hue-rotate(185deg) saturate(2.2)" }} />
            <div className="morph-color absolute inset-0">
              <Image src="/photos/kinderdijk.jpg" alt="Kincir Kinderdijk berwarna senja" fill sizes="90vw" className="object-cover" />
            </div>
            <span className="morph-scan absolute top-0 bottom-0 w-[3px] bg-oranje" aria-hidden="true" />
          </div>
          <div className="relative mt-6 h-20 text-center">
            <p className="morph-cap-a font-display absolute inset-x-0 text-3xl font-black text-blauw sm:text-5xl">Mesin dari kayu.</p>
            <p className="morph-cap-b font-display absolute inset-x-0 text-3xl font-black text-oranje opacity-0 sm:text-5xl">Lalu ia hidup.</p>
          </div>
          <p className="mx-auto flex w-full max-w-4xl justify-between border-t-2 border-blauw/30 pt-3 text-[0.65rem] font-black tracking-[0.18em] text-blauw uppercase"><span>1740-an</span><span>19 kincir</span><span>1 barisan</span></p>
        </div>
      </section>

      {/* WIPE KANAL -> TULIP */}
      <section id="wipe" className="ch-wipe relative h-[210svh] bg-blauw">
        <div className="sticky top-0 h-svh overflow-hidden">
          <Image src="/photos/amsterdam-canal.jpg" alt="Kanal Amsterdam" fill sizes="100vw" className="object-cover" />
          <div className="wipe-top absolute inset-0">
            <Image src="/photos/keukenhof.jpg" alt="Ladang tulip Keukenhof" fill sizes="100vw" className="object-cover" />
          </div>
          <span className="wipe-knob absolute top-0 bottom-0 z-10 w-[3px] bg-paper" aria-hidden="true">
            <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-oranje font-black text-paper">↔</span>
          </span>
          <p className="absolute bottom-20 left-6 z-10 bg-delft-950/75 px-4 py-2.5 font-display text-3xl font-black text-paper sm:left-12 sm:text-5xl">Kanal → <em className="text-oranje-soft">tulip.</em></p>
        </div>
      </section>

      {/* KIPAS KARTU POS */}
      <section id="kipas" className="ch-fan relative overflow-hidden bg-cream px-6 py-24 text-blauw sm:px-12">
        <p data-reveal className="text-center text-[0.7rem] font-bold tracking-[0.3em] uppercase">Dibuka seperti kipas</p>
        <h2 data-reveal className="font-display mt-3 text-center text-[12vw] leading-[0.95] font-black sm:text-7xl">Empat kartu pos.</h2>
        <div className="relative mx-auto mt-14 h-[27rem] max-w-3xl sm:h-[36rem]">
          {["/photos/kinderdijk.jpg", "/photos/amsterdam-canal.jpg", "/photos/keukenhof.jpg", "/photos/giethoorn.jpg"].map((src, i) => (
            <div key={src} className="fan-card absolute top-0 left-1/2 aspect-[3/4] w-48 -translate-x-1/2 overflow-hidden border-[8px] border-paper shadow-[0_24px_50px_rgba(18,41,77,0.35)] sm:w-96" style={{ zIndex: i }}>
              <Image src={src} alt="" fill sizes="40vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* GHOST + BANNER */}
      <section id="banner" className="ch-ghost relative overflow-hidden bg-delft-950 py-16">
        <div className="banner-a font-display whitespace-nowrap text-[16vw] leading-none font-black tracking-tighter text-paper sm:text-[10rem]" aria-hidden="true">KINDERDIJK · KINDERDIJK ·</div>
        <div className="relative mx-auto my-8 aspect-[4/3] w-[92%] max-w-3xl sm:aspect-[16/9] overflow-hidden">
          <Image src="/photos/kinderdijk.jpg" alt="Sembilan belas kincir Kinderdijk" fill sizes="88vw" className="object-cover" />
          {[0, 1, 2].map((i) => (
            <p key={i} className="ghost font-display absolute inset-0 flex items-center justify-center text-[8rem] leading-none font-black text-oranje" style={{ opacity: 0.22 + i * 0.24 }} aria-hidden="true">✳</p>
          ))}
        </div>
        <div className="banner-b font-display whitespace-nowrap text-[16vw] leading-none font-black tracking-tighter text-transparent sm:text-[10rem]" style={{ WebkitTextStroke: "2px #f59a3c" }} aria-hidden="true">1740 · 1740 · 1740 ·</div>
        <p data-reveal className="mx-auto mt-8 max-w-md px-6 text-center font-semibold text-paper/90">Sembilan belas kincir, satu barisan, menjaga air sejak 1740-an.</p>
        <div className="mx-auto mt-8 flex max-w-3xl justify-center gap-2 px-6" aria-hidden="true"><span className="h-1.5 flex-1 bg-rood"/><span className="h-1.5 flex-1 bg-paper"/><span className="h-1.5 flex-1 bg-blauw"/></div>
      </section>

      {/* PANEL STATISTIK */}
      <section id="statistik" className="ch-stats bg-cream px-6 py-20 sm:px-12">
        <p data-reveal className="mx-auto max-w-6xl text-[0.7rem] font-bold tracking-[0.3em] text-blauw uppercase">Negeri di bawah laut, dalam angka</p>
        <h2 data-reveal className="font-display mx-auto mt-3 mb-10 max-w-6xl text-[11vw] leading-[0.95] font-black text-blauw sm:text-7xl">Kecil, padat, <em className="text-oranje">bertahan.</em></h2>
        <div className="stats-panel mx-auto grid max-w-6xl grid-cols-2 overflow-hidden bg-delft-950 text-paper lg:grid-cols-4">
          {[["26%", "di bawah laut", "#ae1c28"], ["17 jt", "penduduk", "#fbf6ea"], ["3.500", "polder", "#2e7d4f"], ["0", "gunung", "#f2c230"]].map(([v, l, c]) => (
            <div key={l} className="border-paper/15 px-6 py-12 text-center odd:border-r lg:border-r lg:last:border-r-0">
              <span className="mx-auto mb-4 block h-1.5 w-10" style={{ background: c }} aria-hidden="true" />
              <p className="font-display text-4xl font-black whitespace-nowrap text-oranje-soft sm:text-6xl">{v}</p>
              <p className="mt-2 text-xs font-bold tracking-[0.18em] text-paper/85 uppercase">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section id="manifesto" className="ch-mani relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-blauw px-6 py-24 text-paper sm:px-12 lg:px-20">
        <div className="mani-rays pointer-events-none absolute -top-40 -right-40 h-[34rem] w-[34rem] rounded-full opacity-50" aria-hidden="true"
          style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,255,255,0.14) 0deg 1deg, transparent 1deg 8deg)" }} />
        <p data-reveal className="relative text-[0.7rem] font-bold tracking-[0.3em] text-oranje-soft uppercase">Manifesto polder</p>
        <p className="font-display relative mt-6 max-w-4xl text-[9vw] leading-[1.12] font-black sm:text-6xl">
          {mani.map((w, i) => <span key={i} className="mani-word">{w} </span>)}
        </p>
      </section>

      {/* NEDERLAND OUTLINE */}
      <section id="nederland" className="ch-ned relative overflow-hidden bg-cream py-20">
        <p className="ned-text font-display whitespace-nowrap text-[24vw] leading-none font-black tracking-tighter text-transparent sm:text-[15rem]" style={{ WebkitTextStroke: "2.5px #21468b" }} aria-hidden="true">NEDERLAND</p>
        <div className="ned-photo relative z-10 mx-auto -mt-[13vw] aspect-[16/10] w-[90%] max-w-4xl overflow-hidden shadow-[0_30px_70px_rgba(33,70,139,0.35)] sm:-mt-32">
          <Image src="/photos/kinderdijk.jpg" alt="Kinderdijk di depan tulisan Nederland" fill sizes="82vw" className="object-cover" />
        </div>
        <p data-reveal className="mt-10 px-6 text-center font-display text-4xl font-black text-blauw sm:text-5xl">Kecil di peta, <em className="text-oranje">besar di air.</em></p>
        <p data-reveal className="mx-auto mt-4 max-w-md px-6 text-center font-semibold text-blauw/80">41.865 km² yang sebagian besar direbut dari laut — dijaga kincir, tanggul, dan kanal setiap hari.</p>
      </section>

      {/* CASCADE SIANG MALAM */}
      <section id="cascade" className="ch-cascade relative overflow-hidden bg-delft-950 px-6 py-24 sm:px-12">
        <h2 data-reveal className="font-display text-[12vw] leading-[0.95] font-black text-paper sm:text-7xl">Siang jadi <em className="text-oranje">malam.</em></h2>
        <div className="relative mt-12 grid grid-cols-4 gap-1.5 sm:gap-3">
          {["/photos/keukenhof.jpg", "/photos/amsterdam-canal.jpg", "/photos/giethoorn.jpg", "/photos/kinderdijk.jpg"].map((src, i) => (
            <div key={src} className="cascade-strip relative aspect-[3/8] overflow-hidden sm:aspect-[3/5]" style={{ marginTop: `${i * 0.8}rem` }}>
              <Image src={src} alt="" fill sizes="25vw" className="object-cover" />
            </div>
          ))}
          <div className="cascade-night pointer-events-none absolute inset-0 bg-blauw opacity-0" aria-hidden="true" />
        </div>
      </section>

      {/* POLDER AIR NAIK */}
      <section id="polder" className="ch-polder relative h-[220svh] bg-cream">
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 py-16 sm:px-12">
          <p className="text-[0.7rem] font-bold tracking-[0.3em] text-blauw uppercase">Di bawah laut</p>
          <h2 className="font-display mt-2 text-[11vw] leading-[0.95] font-black text-blauw sm:text-7xl">Tanah yang <em className="text-oranje">dipinjam.</em></h2>
          <div className="relative mx-auto mt-8 w-full max-w-4xl flex-1 overflow-hidden border-[3px] border-blauw">
            <Image src="/photos/giethoorn.jpg" alt="Desa polder Giethoorn" fill sizes="90vw" className="object-cover" />
            <div className="polder-water absolute inset-x-0 top-0 h-full bg-blauw/70" aria-hidden="true">
              <span className="absolute top-2 left-4 text-xs font-black tracking-[0.2em] text-paper uppercase">Permukaan laut · 0 m</span>
            </div>
            <span className="absolute right-4 bottom-3 z-10 bg-oranje px-2.5 py-1 text-xs font-black text-paper">Polder · −6,7 m</span>
          </div>
          <p className="polder-cap-b mt-6 text-center font-display text-2xl font-black text-rood opacity-0 sm:text-4xl">Lautnya lebih tinggi dari rumahnya.</p>
        </div>
      </section>

      {/* FIETSROUTE */}
      <section id="fietsroute" className="ch-route relative overflow-hidden bg-blauw px-6 py-24 text-paper sm:px-12 lg:px-20">
        <p data-reveal className="text-[0.7rem] font-bold tracking-[0.3em] uppercase">Fietsroute — rute sepeda</p>
        <h2 data-reveal className="font-display mt-3 text-[12vw] leading-[0.95] font-black sm:text-7xl">Enam kota, <em className="text-oranje-soft">satu kayuhan.</em></h2>
        <div className="relative mx-auto mt-8 h-[54svh] max-w-4xl sm:h-[58svh]">
          <svg viewBox="0 30 800 360" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
            <path d="M60 330 C 180 300, 220 250, 320 265 S 520 180, 600 150 S 720 95, 745 80" fill="none" stroke="rgba(251,246,234,0.3)" strokeWidth="4" strokeDasharray="3 12" strokeLinecap="round" />
            <path className="route-path" d="M60 330 C 180 300, 220 250, 320 265 S 520 180, 600 150 S 720 95, 745 80" fill="none" stroke="#f36c21" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <span className="route-bike absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-oranje font-display text-lg font-black text-paper" aria-hidden="true">✳</span>
          {[["Amsterdam", "13%", "76%"], ["Haarlem", "22%", "62%"], ["Leiden", "40%", "60%"], ["Delft", "58%", "44%"], ["Rotterdam", "74%", "32%"], ["Kinderdijk", "86%", "14%"]].map(([name, left, top]) => (
            <span key={name} className="route-city absolute flex -translate-x-1/2 items-center gap-1.5 text-[0.7rem] font-black tracking-[0.14em] uppercase sm:text-xs" style={{ left, top }}>
              <span className="h-2.5 w-2.5 rounded-full bg-tulip ring-2 ring-paper" />{name}
            </span>
          ))}
        </div>
      </section>

      {/* EXPLODED VIEW */}
      <section id="dibongkar" className="ch-exploded relative h-[230svh] bg-blauw text-paper">
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden px-6 py-16 sm:px-12">
          <p className="text-[0.7rem] font-bold tracking-[0.3em] text-oranje-soft uppercase">Dibongkar</p>
          <h2 className="font-display mt-2 text-[11vw] leading-[0.95] font-black sm:text-7xl">Satu mesin, <em className="text-oranje">empat jiwa.</em></h2>
          <div className="relative mx-auto mt-4 w-full max-w-md flex-1" aria-hidden="true">
            <svg viewBox="0 0 400 460" className="h-full w-full">
              <defs><pattern id="stone" width="26" height="14" patternUnits="userSpaceOnUse"><rect width="26" height="14" fill="#e8dcc4"/><path d="M0 13.5H26M13 0v14" stroke="#c9b891" strokeWidth="1.4"/></pattern></defs>
              <g className="ex-sails" stroke="#fbf6ea" strokeLinecap="round">
                {[0,90,180,270].map((d)=>(<g key={d} transform={`rotate(${d} 200 150)`}>
                  <line x1="200" y1="150" x2="200" y2="26" strokeWidth="6"/>
                  <path d="M206 34h44v104h-44z" fill="rgba(251,246,234,0.16)" strokeWidth="3"/>
                  <path d="M206 60h44M206 86h44M206 112h44M228 34v104" strokeWidth="2" opacity="0.8"/>
                </g>))}
                <circle cx="200" cy="150" r="13" fill="#f36c21" stroke="none"/>
              </g>
              <path className="ex-roof" d="M140 254 L200 148 L260 254 Z" fill="#8a5a33"/>
              <path className="ex-roof" d="M156 226h88M168 202h64M182 178h36" stroke="#6f4525" strokeWidth="4" strokeLinecap="round"/>
              <g className="ex-gear"><circle cx="200" cy="302" r="40" fill="none" stroke="#f2c230" strokeWidth="15" strokeDasharray="13 9"/><circle cx="200" cy="302" r="12" fill="#f2c230"/></g>
              <path className="ex-body" d="M154 254 L246 254 L232 442 L168 442 Z" fill="url(#stone)"/>
              <rect className="ex-body" x="188" y="360" width="24" height="82" rx="12" fill="#12294d"/>
              <rect className="ex-body" x="190" y="282" width="20" height="28" rx="4" fill="#f59a3c"/>
            </svg>
          </div>
          <ol className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-2 text-sm font-bold sm:grid-cols-4">
            {["01 · Atap jerami", "02 · Sail penangkap angin", "03 · Roda gigi kayu", "04 · Badan batu"].map((t) => (
              <li key={t} className="ex-cap border-t-2 border-paper/50 pt-2">{t}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* MUSIM */}
      <section id="musim" className="ch-season relative h-[260svh] bg-cream">
        <div className="sticky top-0 flex h-svh flex-col overflow-hidden py-16">
          <p className="px-6 text-[0.7rem] font-bold tracking-[0.3em] text-blauw uppercase sm:px-12">Satu kincir, empat musim</p>
          <div className="relative mx-auto mt-6 h-[56svh] w-[92%] max-w-3xl sm:h-[60svh] overflow-hidden">
            <Image src="/photos/keukenhof.jpg" alt="Musim semi tulip" fill sizes="86vw" className="object-cover" />
            <div className="season-layer absolute inset-0 opacity-0"><Image src="/photos/giethoorn.jpg" alt="Musim panas hijau" fill sizes="86vw" className="object-cover" style={{ filter: "saturate(1.35)" }} /></div>
            <div className="season-layer absolute inset-0 opacity-0"><Image src="/photos/kinderdijk.jpg" alt="Musim gugur emas" fill sizes="86vw" className="object-cover" style={{ filter: "sepia(0.55) saturate(1.3) hue-rotate(-12deg)" }} /></div>
            <div className="season-layer absolute inset-0 opacity-0"><Image src="/photos/amsterdam-canal.jpg" alt="Musim salju" fill sizes="86vw" className="object-cover" style={{ filter: "grayscale(0.55) brightness(1.22) contrast(0.92)" }} /></div>
          </div>
          <div className="mt-6 overflow-hidden" aria-hidden="true">
            <p className="season-ribbon font-display w-max text-[10.5vw] leading-none font-black whitespace-nowrap text-blauw sm:text-8xl">
              SEMI TULIP <span className="text-oranje">✦</span> PANAS HIJAU <span className="text-rood">✦</span> GUGUR EMAS <span className="text-polder">✦</span> SALJU <span className="text-oranje">✦</span>
            </p>
          </div>
        </div>
      </section>

      {/* GALERI ASIMETRIS */}
      <section id="galeri" className="relative overflow-hidden bg-cream px-6 py-24 sm:px-12 lg:px-20">
        <p data-parallax="0.14" className="font-display pointer-events-none absolute top-24 right-0 text-[18vw] opacity-60 leading-none font-black text-transparent select-none sm:text-[12rem]" style={{ WebkitTextStroke: "2px rgba(33,70,139,0.35)" }} aria-hidden="true">POLDER</p>
        <p data-reveal className="relative text-[0.7rem] font-bold tracking-[0.3em] text-blauw uppercase">Galeri polder</p>
        <h2 data-reveal className="font-display relative mt-3 text-[12vw] leading-[0.95] font-black text-blauw sm:text-7xl">Kartu pos <em className="text-oranje">terakhir.</em></h2>
        <div className="relative mt-14 grid grid-cols-12 gap-3">
          <figure className="relative col-span-7 aspect-[4/3.4] overflow-hidden">
            <Image src="/photos/kinderdijk.jpg" alt="Kinderdijk" fill sizes="60vw" className="gal-img object-cover" />
            <figcaption className="absolute bottom-3 left-3 bg-paper px-2 py-1 text-[0.7rem] font-black tracking-[0.16em] text-blauw uppercase">Kinderdijk</figcaption>
          </figure>
          <figure className="relative col-span-5 mt-10 aspect-[3/4.4] overflow-hidden">
            <Image src="/photos/keukenhof.jpg" alt="Keukenhof" fill sizes="40vw" className="gal-img object-cover" />
            <figcaption className="absolute bottom-3 left-3 bg-paper px-2 py-1 text-[0.7rem] font-black tracking-[0.16em] text-rood uppercase">Keukenhof</figcaption>
          </figure>
          <figure className="relative col-span-5 -mt-6 aspect-square overflow-hidden">
            <Image src="/photos/giethoorn.jpg" alt="Giethoorn" fill sizes="40vw" className="gal-img object-cover" />
            <figcaption className="absolute bottom-3 left-3 bg-paper px-2 py-1 text-[0.7rem] font-black tracking-[0.16em] text-polder uppercase">Giethoorn</figcaption>
          </figure>
          <figure className="relative col-span-7 mt-6 aspect-[16/10] overflow-hidden">
            <Image src="/photos/amsterdam-canal.jpg" alt="Amsterdam" fill sizes="60vw" className="gal-img object-cover" />
            <figcaption className="absolute bottom-3 left-3 bg-paper px-2 py-1 text-[0.7rem] font-black tracking-[0.16em] text-oranje uppercase">Amsterdam</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
