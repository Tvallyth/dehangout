/**
 * Closing scene: no boat animation — instead layered Delft-blue
 * canal waves drifting at different speeds, Nami-style, under a
 * simple "Tot ziens" farewell. The round Delft plate grows back
 * over the waves as the final poster moment.
 */

const WAVE_PATH =
  "M0 70 Q 60 10 120 70 T 240 70 T 360 70 T 480 70 T 600 70 T 720 70 T 840 70 T 960 70 T 1080 70 T 1200 70 T 1320 70 T 1440 70 L1440 240 L0 240 Z";

function WaveLayer({
  className,
  fill,
  duration,
  reverse = false,
}: {
  className: string;
  fill: string;
  duration: string;
  reverse?: boolean;
}) {
  return (
    <div className={`absolute left-0 w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="wave-layer block h-full w-[200%]"
        style={{
          animationDuration: duration,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <path d={WAVE_PATH} fill={fill} />
        <path d={WAVE_PATH} fill={fill} transform="translate(1440 0)" />
      </svg>
    </div>
  );
}

export default function WaveFinale() {
  return (
    <section
      id="tot-ziens"
      className="relative flex min-h-[92svh] flex-col overflow-hidden bg-delft-950"
    >
      {/* oranje sun sinking toward the waves */}
      <div
        data-parallax="0.3"
        className="absolute right-8 top-28 h-14 w-14 rounded-full bg-oranje opacity-90 sm:right-[12%] sm:top-24 sm:h-36 sm:w-36"
        aria-hidden="true"
      />
      <div
        data-parallax="0.3"
        className="absolute right-6 top-[6.5rem] h-[4.5rem] w-[4.5rem] rounded-full border-2 border-dashed border-oranje/50 sm:right-[12%] sm:top-24 sm:-m-6 sm:h-48 sm:w-48"
        style={{ animation: "spin-slow 46s linear infinite" }}
        aria-hidden="true"
      />

      <div className="relative z-20 px-6 pt-20 text-center sm:px-10">
        <p data-reveal className="eyebrow mb-5 text-oranje">
          Sampai jumpa di tepi kanal
        </p>
        <h2
          data-reveal
          className="font-display text-7xl leading-[0.94] font-black tracking-tight text-cream sm:text-8xl"
        >
          Tot <em className="text-oranje-soft">ziens.</em>
        </h2>
        <p
          data-reveal
          className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Ombak kanal terus bergerak, baling-baling terus berputar.
          Angin tetap bekerja — Belanda selalu menunggu.
        </p>
      </div>

      {/* Layered waves, back to front */}
      <WaveLayer className="bottom-0 h-[52svh] opacity-35 sm:h-[54svh]" fill="#2b74c9" duration="26s" />
      <WaveLayer className="bottom-0 h-[44svh] opacity-55 sm:h-[46svh]" fill="#14509c" duration="19s" reverse />
      <WaveLayer className="bottom-0 h-[36svh] opacity-80 sm:h-[38svh]" fill="#0e3260" duration="14s" />
      <WaveLayer className="bottom-0 h-[27svh] sm:h-[29svh]" fill="#0a2440" duration="10s" reverse />

      <footer className="relative z-20 mt-auto pb-16 sm:pb-10 text-center">
        <p className="eyebrow text-paper/90">
          De Windmolen — negeri kincir angin
        </p>
      </footer>
    </section>
  );
}
