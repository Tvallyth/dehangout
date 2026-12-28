"use client";
import { useEffect, useRef } from "react";

/* Bar tipis di atas + pill bab kecil di bawah: tidak menghalangi sisi layar. */
const CHAPTERS: Array<[string, string]> = [
  ["poster", "Poster"], ["kinderdijk", "Kinderdijk 3D"], ["kanal", "Kanal"],
  ["keukenhof", "Keukenhof"], ["giethoorn", "Giethoorn"], ["angin-38", "Angin 38"], ["rontgen", "Rontgen"], ["wipe", "Kanal → Tulip"], ["kipas", "Kartu pos"], ["manifesto", "Manifesto"], ["polder", "Polder"], ["fietsroute", "Fietsroute"], ["dibongkar", "Dibongkar"], ["musim", "Musim"], ["galeri", "Galeri"], ["delft", "Delft blue"],
  ["angin", "Angin bekerja"], ["tot-ziens", "Tot ziens"],
];

export default function Progress() {
  const bar = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const mill = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0, ticking = false, max = 1;
    let tops: Array<[number, string]> = [];
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      tops = CHAPTERS.map(([id, name]) => {
        const el = document.getElementById(id);
        return [el ? el.getBoundingClientRect().top + scrollY : 0, name] as [number, string];
      });
    };
    const update = () => {
      ticking = false;
      const t = Math.min(1, Math.max(0, scrollY / max));
      if (bar.current) bar.current.style.transform = `scaleX(${t})`;
      if (mill.current) mill.current.style.transform = `rotate(${t * 540}deg)`;
      let name = CHAPTERS[0][1];
      for (const [top, n] of tops) if (scrollY + innerHeight * 0.45 >= top) name = n;
      if (label.current && label.current.textContent !== name) label.current.textContent = name;
      if (pill.current) {
        const show = Math.min(1, Math.max(0, scrollY / 120));
        pill.current.style.opacity = String(show);
        pill.current.style.transform = `translateY(${(1 - show) * 10}px)`;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; raf = requestAnimationFrame(update); } };
    measure(); update();
    const re = setTimeout(() => { measure(); update(); }, 1600);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    return () => { clearTimeout(re); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", measure); };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40" aria-hidden="true">
      <span className="relative block h-[3px] w-full bg-delft-950/15">
        <span ref={bar} className="absolute inset-0 origin-left bg-oranje" style={{ transform: "scaleX(0)" }} />
      </span>
      <span ref={pill} className="fixed left-4 bottom-[max(0.9rem,env(safe-area-inset-bottom))] flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.6rem] font-bold tracking-[0.2em] text-paper uppercase shadow-[0_8px_20px_rgba(10,36,64,0.35)] sm:left-6"
        style={{ background: "rgba(10,36,64,0.66)", opacity: 0 }}>
        <span ref={mill} className="flex h-6 w-6 items-center justify-center rounded-full bg-oranje font-display text-xs font-black text-paper">✳</span>
        <span ref={label}>Poster</span>
      </span>
    </div>
  );
}
