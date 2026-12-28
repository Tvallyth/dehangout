import Image from "next/image";
import Progress from "@/components/Progress";
import Windmill3D from "@/components/Windmill3D";
import WaveFinale from "@/components/WaveFinale";
import Chapters from "@/components/Chapters";

/* RESET A+B — satu alur film pendek:
   loader kincir → poster Delft → dunia 3D Kinderdijk (scroll = kamera)
   → tiga poster foto nyata → Delft blue → angin bekerja → ombak penutup.
   Sedikit bab, sangat halus. Tanpa jual beli. */

function Stamp({ children }: { children: string }) {
  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border-[2.5px] border-oranje font-display text-base font-black text-oranje">
      {children}
    </span>
  );
}

function Eyebrow({ stamp, children, light = false }: { stamp: string; children: string; light?: boolean }) {
  return (
    <p data-reveal className={`flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.28em] uppercase ${light ? "text-paper" : "text-delft-950"}`}>
      <Stamp>{stamp}</Stamp>{children}
    </p>
  );
}

function PhotoSpread({
  id, stamp, eyebrow, title, accent, body, photo, alt, credit, stat, statLabel, align = "left", pos = "50% 50%",
}: {
  id: string; stamp: string; eyebrow: string; title: string; accent: string; body: string;
  photo: string; alt: string; credit: string; stat: string; statLabel: string;
  align?: "left" | "right"; pos?: string;
}) {
  const right = align === "right";
  return (
    <section id={id} className="relative flex min-h-[104svh] flex-col overflow-hidden bg-delft-950 text-paper">
      <div data-parallax="0.1" className="absolute -inset-y-[7%] inset-x-0" aria-hidden="true">
        <Image src={photo} alt={alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: pos }} />
      </div>
      <div className={`absolute inset-0 ${right ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-delft-950/82 via-delft-950/38 to-transparent`} aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-delft-950/80 to-transparent" aria-hidden="true" />
      <div className={`relative z-20 mt-auto px-6 pb-[max(6.5rem,env(safe-area-inset-bottom))] sm:px-12 sm:pb-20 lg:px-20 ${right ? "ml-auto text-right" : ""}`}>
        <div className={right ? "flex justify-end" : ""}><Eyebrow stamp={stamp} light>{eyebrow}</Eyebrow></div>
        <h2 data-reveal className="font-display mt-4 max-w-3xl text-[12.5vw] leading-[0.95] font-black tracking-tight sm:text-8xl">
          {title} <em className="text-oranje-soft">{accent}</em>
        </h2>
        <p data-reveal className={`mt-4 max-w-md text-[1rem] leading-relaxed text-paper/90 sm:text-lg ${right ? "ml-auto" : ""}`}>{body}</p>
        <p data-reveal className="mt-7 flex items-baseline gap-3" style={{ justifyContent: right ? "flex-end" : "flex-start" }}>
          <span className="font-display text-4xl font-black whitespace-nowrap sm:text-6xl">{stat}</span>
          <span className="max-w-[11rem] text-left text-xs leading-snug font-semibold tracking-wide text-paper/80 uppercase">{statLabel}</span>
        </p>
      </div>
      <p className="absolute top-5 right-5 z-20 text-[0.62rem] font-semibold tracking-[0.18em] text-paper/70 uppercase" aria-hidden="true">{credit}</p>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Progress />

      {/* ===== 1 · POSTER DELFT ===== */}
      <section id="poster" className="relative flex min-h-svh flex-col overflow-hidden">
        <div data-parallax="0.08" className="hero-landscape absolute inset-x-0 -bottom-[6%] h-[58svh] sm:h-[64svh]" aria-hidden="true">
          <Image src="/photos/kinderdijk.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[50%_72%]" />
        </div>
        {/* WIND raksasa berlapis, terpotong tepi — tipografi sebagai pemandangan */}
        <div className="pointer-events-none absolute top-[8%] -right-[20vw] opacity-45 z-0 select-none" aria-hidden="true">
          {[2, 1, 0].map((i) => (
            <p key={i} className="font-display absolute top-0 right-0 text-[32vw] leading-[0.82] font-black tracking-tighter whitespace-nowrap sm:text-[17rem]"
              style={{
                transform: `translate(${-i * 10}px, ${i * 8}px)`,
                color: i === 0 ? "rgba(14,50,96,0.16)" : "transparent",
                backgroundImage: i === 0 ? undefined : `linear-gradient(90deg, rgba(217,79,30,0), rgba(245,154,60,${0.5 - i * 0.12}))`,
                WebkitBackgroundClip: i === 0 ? undefined : "text", backgroundClip: i === 0 ? undefined : "text",
              }}>WIND</p>
          ))}
        </div>

        <header className="relative z-30 flex items-center justify-between border-b-2 border-delft-950/85 px-5 py-3.5 sm:px-10">
          <a href="#poster" className="flex items-center gap-2.5" aria-label="De Windmolen, kembali ke atas">
            <span className="seal-spin flex h-10 w-10 items-center justify-center rounded-full bg-oranje font-display text-lg font-black text-paper">W</span>
            <span className="font-display text-[1.65rem] leading-none font-black text-delft-950 italic">Windmolen</span>
          </a>
          <nav className="hidden items-center gap-9 text-[0.95rem] font-bold text-delft-950 md:flex" aria-label="Navigasi bab">
            <a className="nav-link text-oranje" href="#kinderdijk">Kinderdijk 3D</a>
            <a className="nav-link" href="#kanal">Kanal</a>
            <a className="nav-link" href="#keukenhof">Keukenhof</a>
            <a className="nav-link" href="#tot-ziens">Tot ziens</a>
          </nav>
          <p className="text-[0.68rem] font-bold tracking-[0.24em] text-delft-950 uppercase md:hidden">Nederland</p>
        </header>
        <div className="flag-stripe relative z-30 h-[6px]" aria-hidden="true" />

        <div className="relative z-20 px-6 pt-9 sm:px-12 sm:pt-14 lg:px-20">
          <p className="hero-rise flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.28em] text-delft-950 uppercase" style={{ "--d": "0.05s" } as React.CSSProperties}>
            <Stamp>風</Stamp> Negeri angin <span className="text-oranje">/</span> Nederland
          </p>
          <h1 className="font-display hero-rise mt-3 text-[15.5vw] leading-[0.92] font-black tracking-tight text-delft-950 sm:text-[6.4rem] lg:text-[8rem]" style={{ "--d": "0.16s" } as React.CSSProperties}>
            Negeri Kincir<br /><em className="text-oranje">Angin.</em>
          </h1>
          <p className="hero-rise mt-4 max-w-[17rem] text-[1.02rem] leading-snug font-semibold text-delft-950 sm:max-w-sm sm:text-xl" style={{ "--d": "0.3s" } as React.CSSProperties}>
            Goedendag. Angin bekerja, air dijinakkan.
          </p>
        </div>

        {/* ruang piring Delft aktor */}
        <div className="relative z-0 flex-1" aria-hidden="true" />

        <div className="relative z-20 flex items-end justify-between px-6 pb-7 sm:px-12 lg:px-20">
          <a href="#kinderdijk" className="hero-rise group flex items-center gap-3 text-paper" style={{ "--d": "0.5s" } as React.CSSProperties} aria-label="Masuk dunia 3D Kinderdijk">
            <span className="cue-bob flex h-11 w-11 items-center justify-center rounded-full bg-oranje text-xl font-black shadow-[0_10px_24px_rgba(10,36,64,0.35)]">↓</span>
            <span className="text-[0.7rem] font-bold tracking-[0.26em] uppercase [text-shadow:0_1px_8px_rgba(10,36,64,0.9)]">Scroll — masuk 3D</span>
          </a>
          <p className="hero-rise hidden text-right text-[0.68rem] font-bold tracking-[0.22em] text-paper uppercase [text-shadow:0_1px_8px_rgba(10,36,64,0.9)] sm:block" style={{ "--d": "0.6s" } as React.CSSProperties}>
            51.88° LU — 4.63° BT<br />Kinderdijk, senja
          </p>
        </div>
      </section>

      {/* pita kota */}
      <div className="overflow-hidden border-y-2 border-delft-950 bg-delft-950 py-2.5 text-paper" aria-hidden="true">
        <div className="marquee-track flex w-max font-display text-lg font-black tracking-wide whitespace-nowrap">
          {[0, 1].map((n) => (
            <span key={n} className="pr-2">AMSTERDAM ✦ KINDERDIJK ✦ KEUKENHOF ✦ DELFT ✦ GIETHOORN ✦ ROTTERDAM ✦ UTRECHT ✦&nbsp;</span>
          ))}
        </div>
      </div>

      {/* ===== 2 · FILM 3D: scroll jadi kamera ===== */}
      <Windmill3D />

      {/* ===== 3–5 · TIGA POSTER FOTO NYATA ===== */}
      <PhotoSpread
        id="kanal" stamp="運" eyebrow="Amsterdam — Grachtengordel"
        title="Kota yang" accent="mengapung."
        body="Rumah sempit di atas tiang pancang, perahu di bawah, sepeda di atas jembatan. Seratus kilometer kanal membelah kota."
        photo="/photos/amsterdam-canal.jpg" alt="Rumah kanal Amsterdam dan perahu di atas air"
        credit="Foto: Cup of Jo" stat="100 km" statLabel="kanal · 1.500 jembatan" pos="50% 62%"
      />
      <PhotoSpread
        id="keukenhof" stamp="花" eyebrow="Keukenhof — musim semi" align="right"
        title="Tujuh juta" accent="tulip mekar."
        body="Delapan minggu setahun, garis-garis warna membentang sampai ke horizon. Lalu hilang, menunggu musim berikutnya."
        photo="/photos/keukenhof.jpg" alt="Ladang tulip Keukenhof bergaris warna sampai horizon"
        credit="Foto: Tusk Travel" stat="7 jt" statLabel="tulip dalam 8 minggu"
      />
      <PhotoSpread
        id="giethoorn" stamp="村" eyebrow="Giethoorn — desa tanpa jalan"
        title="Hanya kanal," accent="tanpa jalan."
        body="Tanpa jalan raya. Ke mana-mana naik perahu, pelan-pelan, di bawah 176 jembatan kayu kecil."
        photo="/photos/giethoorn.jpg" alt="Desa Giethoorn dengan kanal dan rumah beratap jerami"
        credit="Foto: Wine Traveler" stat="176" statLabel="jembatan kayu kecil"
      />

      {/* ===== BAB BANYAK: itel remix Belanda ===== */}
      <Chapters />

      {/* ===== 6 · DELFT BLUE ===== */}
      <section id="delft" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-delft-950 px-6 py-20 text-paper sm:px-12 lg:px-20">
        <div data-parallax="-0.18" className="absolute top-8 -left-28 h-72 w-72 rounded-full border-[16px] border-delft-500/20 sm:h-[26rem] sm:w-[26rem]" aria-hidden="true" />
        <div data-parallax="0.18" className="absolute -right-20 bottom-10 h-52 w-52 rounded-full border-[12px] border-oranje/25 sm:h-80 sm:w-80" aria-hidden="true" />
        <div className="relative z-20">
          <Eyebrow stamp="青" light>Delft blue — sejak abad ke-17</Eyebrow>
          <h2 data-reveal className="font-display mt-4 max-w-4xl text-[14vw] leading-[0.92] font-black tracking-tight sm:text-8xl">
            Biru di atas<br /><em className="text-oranje-soft">putih susu.</em>
          </h2>
          <p data-reveal className="mt-7 max-w-xl text-lg leading-relaxed text-paper/85">
            Pengrajin Delft melukis kincir, kanal, dan tulip dengan biru kobalt
            di atas keramik putih. Piring raksasa di layar pertama adalah
            penghormatan untuk mereka — ia menyusut saat kamu membaca, dan
            membesar lagi di ombak terakhir.
          </p>
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {[["±26%", "wilayah di bawah permukaan laut"], ["1.000+", "kincir tua masih berputar"], ["19", "kincir Kinderdijk menjaga air"], ["1740-an", "sejak kapan mereka bekerja"]].map(([v, l]) => (
              <div key={l} data-reveal className="border-t-[3px] border-paper/70 pt-4">
                <p className="font-display text-4xl font-black tracking-tight whitespace-nowrap sm:text-6xl">{v}</p>
                <p className="mt-1.5 max-w-[13rem] text-sm leading-snug font-semibold text-paper/85">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7 · ANGIN BEKERJA ===== */}
      <section id="angin" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-oranje px-6 py-20 text-paper sm:px-12 lg:px-20">
        <p data-parallax="0.12" className="font-display pointer-events-none absolute right-[2vw] bottom-[10%] text-[20vw] leading-none font-black tracking-tighter text-paper/15 select-none sm:text-[15rem]" aria-hidden="true">38</p>
        <div className="relative z-20">
          <Eyebrow stamp="風" light>Mesin tertua negeri ini</Eyebrow>
          <h2 data-reveal className="font-display mt-4 max-w-4xl text-[14vw] leading-[0.92] font-black tracking-tight sm:text-8xl">
            Angin <em>bekerja,</em><br />air menurut.
          </h2>
          <p data-reveal className="mt-7 max-w-xl text-lg leading-relaxed font-semibold text-paper/95">
            Sebelum ada listrik, sail kincir sudah memompa polder kering,
            menggiling gandum, dan menggergaji kayu untuk kapal. Setiap
            27 April, Koningsdag, seluruh negeri berubah oranye — warna
            yang sama yang menyala di sini.
          </p>
          <p data-reveal className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-[0.72rem] font-bold tracking-[0.22em] uppercase">
            <span>38 km/jam — angin pesisir</span><span>4 sail, satu poros</span><span>0 emisi, sejak 1740</span>
          </p>
        </div>
      </section>

      {/* ===== 8 · OMBAK PENUTUP ===== */}
      <WaveFinale />
    </main>
  );
}
