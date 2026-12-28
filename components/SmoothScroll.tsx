"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling wired into GSAP's ticker so ScrollTrigger
 * scrub animations stay perfectly in sync (the Nami-style smoothness).
 * Also drives [data-parallax] layers and [data-reveal] text.
 */
export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    /* lerp (bukan duration panjang): scroll mengejar target secara
       eksponensial berbasis frame — terasa seperti mentega, tidak
       melayang kaku di belakang jari/roda. Sentuh tetap native
       (syncTouch off) agar momentum HP asli yang bekerja. */
    const lenis = new Lenis({
      lerp: reduced ? 1 : 0.09,
      smoothWheel: !reduced,
      touchMultiplier: 1,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // In-page anchors glide through Lenis instead of jumping.
    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const target = document.querySelector(anchor.hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: reduced ? 0 : 1.6 });
    };
    document.addEventListener("click", onAnchorClick);

    /* Hangatkan chunk Three.js saat idle sesudah loader: parse-nya
       tidak menghantam main thread di tengah scroll menuju bab 3D. */
    const warm = setTimeout(() => {
      const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
      if (idle) idle(() => void import("three"));
      else void import("three");
    }, 2600);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(500, 33);

    const ctx = gsap.context(() => {
      // Layered parallax: elements drift at their own speed.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax ?? "0.2");
        gsap.fromTo(
          el,
          { y: () => speed * 260 },
          {
            y: () => speed * -260,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.35,
            },
          },
        );
      });

      // Gentle text reveal.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    });

    return () => {
      clearTimeout(warm);
      document.removeEventListener("click", onAnchorClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
