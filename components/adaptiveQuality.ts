/* Kualitas adaptif bab 3D: ukur FPS bergulir dari frame yang benar-benar
   dirender, turunkan level kualitas bertahap bila FPS berkelanjutan rendah.
   Hanya turun dalam satu sesi (tanpa osilasi naik-turun); pemulihan FPS
   tidak menaikkan level lagi. Logika murni tanpa DOM/WebGL agar bisa
   diuji dengan simulasi timestamp frame. */

export type AdaptiveQualityOptions = {
  /** Level tertinggi (paling ringan) yang boleh dicapai, mis. 3. */
  maxLevel: number;
  /** Masa abaikan di awal (compile shader / tekstur pertama). */
  warmupMs?: number;
  /** Panjang jendela pengukuran FPS. */
  windowMs?: number;
  /** Di bawah FPS rata-rata ini selama satu jendela penuh -> turun level. */
  thresholdFps?: number;
  /** Jeda setelah turun level sebelum pengukuran berikutnya dimulai. */
  cooldownMs?: number;
  /** Jeda antar-frame lebih lama dari ini = bab/tab baru aktif lagi. */
  gapMs?: number;
};

export class AdaptiveQuality {
  level = 0;
  private readonly maxLevel: number;
  private readonly warmupMs: number;
  private readonly windowMs: number;
  private readonly thresholdFps: number;
  private readonly cooldownMs: number;
  private readonly gapMs: number;

  private last: number | null = null;
  private warmupUntil = 0;
  private cooldownUntil = 0;
  private windowStart = 0;
  private frames = 0;
  private clampedMs = 0;

  constructor(opts: AdaptiveQualityOptions) {
    this.maxLevel = opts.maxLevel;
    this.warmupMs = opts.warmupMs ?? 600;
    this.windowMs = opts.windowMs ?? 800;
    this.thresholdFps = opts.thresholdFps ?? 50;
    this.cooldownMs = opts.cooldownMs ?? 900;
    this.gapMs = opts.gapMs ?? 600;
  }

  private resetWindow(now: number) {
    this.windowStart = now;
    this.frames = 0;
    this.clampedMs = 0;
  }

  /**
   * Catat satu frame yang selesai dirender pada timestamp `now`
   * (performance.now()). Panggil hanya saat bab terlihat & tab aktif.
   * Mengembalikan level baru bila baru saja turun, selain itu null.
   */
  sample(now: number): number | null {
    if (this.level >= this.maxLevel) return null;

    if (this.last === null) {
      this.last = now;
      this.warmupUntil = now + this.warmupMs;
      this.resetWindow(now);
      return null;
    }

    const dt = now - this.last;
    this.last = now;

    // Bab baru kembali terlihat / tab aktif lagi: jangan hitung jedanya
    // sebagai frame lambat, beri warm-up singkat.
    if (dt > this.gapMs) {
      this.warmupUntil = now + Math.min(this.warmupMs, 600);
      this.resetWindow(now);
      return null;
    }

    if (now < this.warmupUntil || now < this.cooldownUntil) {
      this.resetWindow(now);
      return null;
    }

    this.frames += 1;
    // Clamp dt: satu hitch panjang (GC, decode) tidak boleh sendirian
    // menjatuhkan rata-rata jendela dan memicu penurunan kualitas.
    this.clampedMs += Math.min(dt, 100);

    if (now - this.windowStart < this.windowMs) return null;

    const fps = this.frames / (this.clampedMs / 1000);
    this.resetWindow(now);
    if (fps >= this.thresholdFps) return null;

    this.level += 1;
    this.cooldownUntil = now + this.cooldownMs;
    return this.level;
  }
}
