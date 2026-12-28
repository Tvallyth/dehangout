"use client";

import { useEffect, useRef, useState } from "react";

const PETALS = [
  { left: "10%", color: "#e23a5e", delay: "0s", size: 20, drift: 46 },
  { left: "22%", color: "#f59a3c", delay: "0.3s", size: 15, drift: -30 },
  { left: "66%", color: "#d6336c", delay: "0.15s", size: 18, drift: 38 },
  { left: "82%", color: "#f6c453", delay: "0.5s", size: 14, drift: -44 },
  { left: "44%", color: "#e8710a", delay: "0.65s", size: 16, drift: 26 },
  { left: "56%", color: "#e23a5e", delay: "0.85s", size: 13, drift: -22 },
];

/** Satu baling-baling kisi (lattice) ala kincir Belanda asli. */
function Sail({ deg }: { deg: number }) {
  return (
    <g transform={`rotate(${deg} 100 100)`}>
      <line x1="100" y1="100" x2="100" y2="8" stroke="#0a2440" strokeWidth="3" strokeLinecap="round" />
      <g stroke="#14509c" strokeWidth="1.6" opacity="0.9">
        {[18, 34, 50, 66, 82].map((y) => (
          <line key={y} x1="100" y1={y} x2={100 + (92 - y) * 0.42} y2={y} />
        ))}
        <line x1="134" y1="14" x2="103" y2="90" />
        <line x1="118" y1="16" x2="101" y2="90" />
      </g>
      <path d="M100 12 L133 16 L104 88 L100 88 Z" fill="#14509c" opacity="0.38" />
    </g>
  );
}

/**
 * Loading fluid: baling kisi berputar kencang dengan ghost motion-blur,
 * melambat mengikuti fisika pegas (spring) ke putaran pelan yang tidak
 * pernah berhenti, lalu iris membuka sinematik ke homepage.
 */
export default function Loader() {
  const [phase, setPhase] = useState<"show" | "leaving" | "gone">("show");
  const bladesRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("is-loading");

    let raf = 0;
    let angle = -32;
    let velocity = reduced ? 26 : 860;
    const idle = reduced ? 10 : 40;
    let last = performance.now();
    const spin = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      // pegas teredam: melambat mulus, sedikit overshoot hidup, tak pernah nol
      velocity += (idle - velocity) * (1 - Math.exp(-dt * 1.35));
      angle = (angle + velocity * dt) % 360;
      const blur = Math.min(Math.max((velocity - idle) / 700, 0), 1);
      if (bladesRef.current) {
        bladesRef.current.style.transform = `rotate(${angle}deg) scale(${1 + blur * 0.02})`;
      }
      if (ghostRef.current) {
        ghostRef.current.style.transform = `rotate(${angle - velocity * 0.045}deg)`;
        ghostRef.current.style.opacity = String(blur * 0.55);
      }
      raf = requestAnimationFrame(spin);
    };
    raf = requestAnimationFrame(spin);

    const leave = setTimeout(
      () => {
        setPhase("leaving");
        document.documentElement.classList.add("is-open");
      },
      reduced ? 300 : 1650,
    );
    const gone = setTimeout(() => setPhase("gone"), reduced ? 600 : 2600);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(leave);
      clearTimeout(gone);
    };
  }, []);

  const skip = () => {
    if (phaseRef.current !== "show") return;
    document.documentElement.classList.add("is-open");
    setPhase("leaving");
    setTimeout(() => setPhase("gone"), 850);
  };

  if (phase === "gone") return null;

  const sails = (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[45, 135, 225, 315].map((deg) => (
        <Sail key={deg} deg={deg} />
      ))}
    </svg>
  );

  return (
    <div
      role="status"
      aria-label="Memuat De Windmolen"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-cream text-delft-950 ${
        phase === "leaving" ? "loader-iris-out" : ""
      }`}
    >
      {PETALS.slice(0,0).map((petal, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="loader-petal absolute bottom-[-4%]"
          style={
            {
              left: petal.left,
              width: petal.size,
              height: petal.size * 1.35,
              background: petal.color,
              animationDelay: petal.delay,
              "--drift": `${petal.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}

      

      <div aria-hidden="true" className="relative h-56 w-56 sm:h-64 sm:w-64">
        <div className="loader-ring absolute inset-0 rounded-full border border-delft-950/25" />
        <div className="loader-ring absolute inset-4 rounded-full border border-dashed border-oranje/40" style={{ animationDelay: "-6s" }} />
        <div ref={ghostRef} className="absolute inset-0">
          {sails}
        </div>
        <div ref={bladesRef} className="absolute inset-0">
          {sails}
        </div>
        <div className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-oranje ring-4 ring-cream" />
      </div>

      <p className="eyebrow loader-text-in mt-9 text-oranje">Negeri kincir angin</p>
      <p className="font-display loader-text-in mt-2 text-4xl font-semibold sm:text-5xl" style={{ animationDelay: "0.12s" }}>
        De <em className="text-oranje">Wind</em>molen
      </p>
      <p className="loader-text-in mt-3 px-6 text-center text-sm text-delft-950/65" style={{ animationDelay: "0.24s" }}>
        Angin kencang, lalu tenang — tidak pernah berhenti…
      </p>

      <div aria-hidden="true" className="mt-7 h-1 w-44 overflow-hidden rounded-full bg-delft-950/15">
        <div className="loader-bar h-full rounded-full" />
      </div>

      <button
        type="button"
        onClick={skip}
        className="eyebrow absolute right-6 bottom-6 px-2 py-3 text-delft-950/70 underline decoration-oranje decoration-2 underline-offset-8 transition-all duration-300 hover:text-oranje active:scale-95"
      >
        Lewati
      </button>
    </div>
  );
}
