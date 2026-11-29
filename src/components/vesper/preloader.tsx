"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * The overture. A black curtain with the maison mark and a component
 * count winding up to 319, then it draws away to reveal the assembly.
 * Ceremony before the product — the way a boutique opens its doors.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Defer out of the effect body: a synchronous setState here
      // triggers cascading renders (react-hooks/set-state-in-effect).
      const id = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(id);
    }

    // lock scroll while the curtain is up
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const root = rootRef.current!;

    const n = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        window.__lenis?.start();
        setGone(true);
      },
    });
    tl.to({}, { duration: 0.2 })
      .fromTo("[data-pl-mark]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
      .fromTo("[data-pl-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, "-=0.7")
      .to(
        n,
        {
          v: 319,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = String(Math.round(n.v)).padStart(3, "0");
          },
        },
        "-=1.4"
      )
      .to("[data-pl-inner]", { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" }, "+=0.15")
      .to(root, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.1");

    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian">
      <div data-pl-inner className="flex flex-col items-center">
        <p data-pl-mark className="font-vesper text-3xl tracking-[0.5em] text-porcelain md:text-4xl">
          VESPER
        </p>
        <span data-pl-rule className="mt-6 block h-px w-40 origin-left bg-gold/60" />
        <p className="mt-6 text-[10px] uppercase tracking-[0.4em] text-ash">
          Calibrating · <span ref={countRef} className="tabular-nums text-porcelain">000</span> / 319
        </p>
      </div>
    </div>
  );
}
