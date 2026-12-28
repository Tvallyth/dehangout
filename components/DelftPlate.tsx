"use client";

import { useEffect, useRef } from "react";

/**
 * The big round Delft plate actor.
 * Large in the hero, then it shrinks, fades and steps off the
 * left edge for the whole story so text is never covered. It
 * ONLY grows back when the wave finale (#tot-ziens) itself has
 * entered the viewport — anchored to that section's position,
 * never to a percentage of total page scroll (that made it
 * reappear over body text long before the bottom).
 * Motion is a per-frame lerp toward the scroll-derived target,
 * so it glides with inertia instead of tracking rigidly.
 */
type Pose = { scale: number; opacity: number; rotate: number; x: number; y: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  scale: mix(a.scale, b.scale, t),
  opacity: mix(a.opacity, b.opacity, t),
  rotate: mix(a.rotate, b.rotate, t),
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
});

export default function DelftPlate() {
  const plateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const plate = plateRef.current;
    if (!plate) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let current: Pose | null = null;
    let lastT = performance.now();
    /* Cache posisi dokumen finale: getBoundingClientRect tiap frame =
       layout read permanen. Refresh saat resize + berkala ringan. */
    let finTop = Number.POSITIVE_INFINITY;
    let frameNo = 0;
    const measureFinale = () => {
      const fin = document.getElementById("tot-ziens");
      if (fin) finTop = fin.getBoundingClientRect().top + window.scrollY;
    };
    measureFinale();
    const remeasure = setTimeout(measureFinale, 1500);
    addEventListener("resize", measureFinale);

    const targetPose = (): Pose => {
      const mobile = window.innerWidth < 768;
      const vh = window.innerHeight;
      const hero: Pose = { scale: 1, opacity: 1, rotate: 0, x: 0, y: 0 };
      // Parked: tiny, near-invisible, mostly off the left edge.
      const aside: Pose = {
        scale: 0.16, opacity: 0.05, rotate: 210,
        x: mobile ? -175 : -265, y: 4,
      };
      // Finale: back over the waves, low-left on mobile so the
      // farewell text above stays completely clear.
      const finale: Pose = {
        scale: mobile ? 0.62 : 0.74, opacity: 0.97, rotate: 360,
        x: 0, y: mobile ? 16 : 14,
      };

      const heroT = easeInOut(clamp01(window.scrollY / (vh * 0.85)));
      let pose = mixPose(hero, aside, heroT);

      // 0 until the finale top reaches the viewport bottom,
      // 1 once it has risen 72% of a screen into view.
      const finT = easeInOut(clamp01((vh - (finTop - window.scrollY)) / (vh * 0.72)));
      if (finT > 0) pose = mixPose(pose, finale, finT);
      return pose;
    };

    let lastScroll = -1;
    const frame = () => {
      frameNo += 1;
      if (frameNo % 180 === 0) measureFinale();
      // Settled + tidak scroll: nol kerja per frame.
      if (current && plate.dataset.pose === "done" && window.scrollY === lastScroll) {
        lastT = performance.now();
        raf = requestAnimationFrame(frame);
        return;
      }
      lastScroll = window.scrollY;
      const target = targetPose();
      if (!current || reduced) {
        current = target;
        lastT = performance.now();
      } else {
        const now = performance.now();
        const dt = Math.min(0.1, (now - lastT) / 1000);
        lastT = now;
        const k = 1 - Math.exp(-dt * 7); // time-based inertia, frame-rate independent
        current = mixPose(current, target, k);
        if (Math.abs(current.scale - target.scale) < 0.0004) current = target;
      }
      const settled = current === target;
      // Parked mid-story: hide fully so the compositor skips it.
      plate.style.visibility = settled && current.opacity < 0.06 ? "hidden" : "visible";
      if (!settled || plate.dataset.pose !== "done") {
        plate.style.transform =
          `translate(${current.x}%, ${current.y}%) rotate(${current.rotate}deg) scale(${current.scale})`;
        plate.style.opacity = String(current.opacity);
        plate.dataset.pose = settled ? "done" : "";
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); clearTimeout(remeasure); removeEventListener("resize", measureFinale); };
  }, []);

  return (
    <div
      className="hero-plate-in pointer-events-none fixed inset-0 z-10 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Mobile: plate sits in the lower half, clear of the greeting
          title above it; sized to fit 360-430px with margins.
          Desktop: centered, larger, offset right of the text column. */}
      <div className="mt-[34svh] sm:mt-[26svh] lg:mt-[10svh] lg:ml-[44vw]">
        <div
          ref={plateRef}
          className="aspect-square w-[min(84vw,52svh,460px)] will-change-transform lg:w-[min(38vw,560px)]"
        >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <clipPath id="plate-scene"><circle cx="200" cy="200" r="118" /></clipPath>
            <linearGradient id="plate-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fb2e5" /><stop offset="45%" stopColor="#f6c177" /><stop offset="78%" stopColor="#f59a3c" /><stop offset="100%" stopColor="#e2703a" />
            </linearGradient>
            <radialGradient id="plate-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd98a" /><stop offset="55%" stopColor="#f59a3c" /><stop offset="100%" stopColor="#d94f1e" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="197" fill="#f7efdb" />
          <circle cx="200" cy="200" r="197" fill="none" stroke="#0e3260" strokeWidth="3.5" />
          <circle cx="200" cy="200" r="182" fill="none" stroke="#14509c" strokeWidth="1.6" />
          {/* dense Delft rim: alternating petals + dots */}
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 158;
            const y = 200 + Math.sin(a) * 158;
            return (
              <g key={i} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`}>
                <path d={`M ${x} ${y - 16} Q ${x + 9} ${y} ${x} ${y + 16} Q ${x - 9} ${y} ${x} ${y - 16}`} fill={i % 4 === 0 ? "#0e3260" : "#14509c"} opacity="0.92" />
                <circle cx={x} cy={y} r="2.6" fill="#fdfaf1" />
              </g>
            );
          })}
          <circle cx="200" cy="200" r="134" fill="none" stroke="#0e3260" strokeWidth="2.4" />
          <circle cx="200" cy="200" r="126" fill="none" stroke="#14509c" strokeWidth="1.2" strokeDasharray="2 6" />
          {/* scene inside the plate */}
          <g clipPath="url(#plate-scene)">
            <rect x="82" y="82" width="236" height="236" fill="url(#plate-sky)" />
            <circle cx="262" cy="128" r="34" fill="#f59a3c" opacity="0.35" />
            <circle cx="262" cy="128" r="24" fill="url(#plate-sun)" />
            <g fill="none" stroke="#14509c" strokeWidth="3" strokeLinecap="round" opacity="0.75">
              <path d="M104 118 q10 -8 20 0 q10 -8 20 0" />
              <path d="M236 102 q8 -6 16 0 q8 -6 16 0" />
            </g>
            {/* distant mills */}
            <g stroke="#14509c" strokeWidth="3" strokeLinecap="round" opacity="0.55">
              <path d="M112 238 L120 198 L128 198 L136 238 M124 192 L104 172 M124 192 L144 172 M124 192 L104 212 M124 192 L144 212" fill="none" />
              <path d="M272 242 L279 208 L286 208 L293 242 M282 202 L266 186 M282 202 L298 186" fill="none" />
            </g>
            {/* tulip field stripes */}
            <g>
              <path d="M82 252 L318 252 L318 318 L82 318 Z" fill="#3e7d4e" />
              <path d="M82 260 L318 252 L318 264 L82 274 Z" fill="#d94f1e" />
              <path d="M82 276 L318 266 L318 278 L82 290 Z" fill="#e5638c" />
              <path d="M82 292 L318 282 L318 294 L82 306 Z" fill="#f2c14e" />
              <path d="M82 306 L318 296 L318 318 L82 318 Z" fill="#14509c" />
              {Array.from({ length: 26 }).map((_, i) => (
                <circle key={i} cx={96 + ((i * 37) % 208)} cy={258 + ((i * 13) % 44)} r="3" fill={["#fdfaf1", "#d94f1e", "#f2c14e", "#e5638c"][i % 4]} opacity="0.95" />
              ))}
            </g>
            {/* main windmill */}
            <path d="M172 268 L188 168 L212 168 L228 268 Z" fill="#0e3260" />
            <path d="M188 168 L212 168 L206 146 L194 146 Z" fill="#14509c" />
            <rect x="194" y="226" width="12" height="24" rx="6" fill="#fbf6ea" />
            <rect x="194" y="192" width="12" height="15" rx="3" fill="#f59a3c" />
            <g className="plate-blades">
              {[18, 108, 198, 288].map((deg) => (
                <g key={deg} transform={`rotate(${deg} 200 168)`}>
                  <rect x="197.5" y="82" width="5" height="86" fill="#0e3260" />
                  <path d="M202.5 86 L230 94 L230 152 L202.5 160 Z" fill="#2b74c9" opacity="0.92" />
                  <path d="M202.5 104 H230 M202.5 122 H230 M202.5 140 H230" stroke="#fbf6ea" strokeWidth="2.2" opacity="0.75" />
                </g>
              ))}
            </g>
            <circle cx="200" cy="168" r="9" fill="#d94f1e" stroke="#fbf6ea" strokeWidth="2.5" />
            {/* canal waves */}
            <g fill="none" stroke="#fdfaf1" strokeWidth="4" strokeLinecap="round" opacity="0.9">
              <path d="M96 292 q14 -9 28 0 t28 0 t28 0 t28 0 t28 0 t28 0" />
            </g>
          </g>
          <circle cx="200" cy="200" r="118" fill="none" stroke="#0e3260" strokeWidth="2" />
          <circle cx="200" cy="200" r="188" fill="none" stroke="#b98a3e" strokeWidth="1.4" opacity="0.8" />
        </svg>
        </div>
      </div>
    </div>
  );
}
