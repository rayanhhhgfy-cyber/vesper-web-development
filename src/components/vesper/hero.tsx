"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { unlockVideo } from "@/lib/unlock-video";
import { scrollToSection, useVesper } from "./vesper-context";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function Hero() {
  const { t } = useVesper();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  const BEATS = useMemo(
    () => [
      { at: [0.08, 0.28], lines: [t.beat1a, t.beat1b, t.beat1c] },
      { at: [0.34, 0.54], lines: [t.beat2a, t.beat2b, t.beat2c] },
      { at: [0.6, 0.78], lines: [t.beat3a, t.beat3b] },
    ],
    [t]
  );

  useEffect(() => {
    const section = sectionRef.current!;
    const video = videoRef.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let duration = 0;
    let target = 0;
    let current = 0;

    // before the first scroll the film breathes on its own — the parts
    // drift in a slow loop; the moment you scroll, it hands over to the
    // scrub (synced so there's no jump)
    let mode: "idle" | "scrub" = reduced ? "scrub" : "idle";
    const IDLE_END = 1.7;

    const startIdle = () => {
      if (mode !== "idle" || !duration) return;
      video.playbackRate = 0.55;
      video.play().catch(() => {});
    };
    const exitIdle = () => {
      if (mode !== "idle") return;
      mode = "scrub";
      video.pause();
      current = video.currentTime; // continue smoothly from here
    };
    const onFirstInput = () => exitIdle();
    window.addEventListener("wheel", onFirstInput, { once: true, passive: true });
    window.addEventListener("touchmove", onFirstInput, { once: true, passive: true });
    window.addEventListener("keydown", onFirstInput, { once: true });

    const onMeta = () => {
      duration = video.duration || 0;
      startIdle();
    };
    const onCanPlay = () => {
      setReady(true);
      startIdle();
    };
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("canplay", onCanPlay);
    if (video.readyState >= 1) onMeta();
    if (video.readyState >= 3) setReady(true);

    const counter = { v: 0 };
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        if (self.progress > 0.0015) exitIdle();
        if (duration) target = self.progress * (duration - 0.06);
        const n = Math.round(self.progress * 319);
        if (countRef.current && n !== counter.v) {
          counter.v = n;
          countRef.current.textContent = String(n).padStart(3, "0");
        }
        if (barRef.current) barRef.current.style.transform = `scaleY(${self.progress})`;
      },
    });

    // seeking while the file still downloads aborts the fetch every frame
    const tick = () => {
      if (!duration || video.readyState < 2) return;
      if (mode === "idle") {
        if (video.paused) video.play().catch(() => {});
        if (video.currentTime >= IDLE_END) video.currentTime = 0.02; // loop the drift
        return;
      }
      current += (target - current) * 0.14;
      if (Math.abs(video.currentTime - current) > 0.005) video.currentTime = current;
    };
    gsap.ticker.add(tick);

    // mobile browsers won't decode a video that has never played
    const releaseVideo = unlockVideo(video);

    const ctx = gsap.context(() => {
      // opening headline — char reveal with blur
      const split = new SplitText(titleRef.current, { type: "chars, words" });
      const intro = gsap.timeline({ delay: 0.35 });
      intro
        .fromTo(
          split.chars,
          { opacity: 0, yPercent: 60, filter: "blur(10px)" },
          { opacity: 1, yPercent: 0, filter: "blur(0px)", stagger: 0.035, duration: 1.1, ease: "power3.out" }
        )
        .fromTo(
          "[data-hero-underline]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power2.inOut" },
          "-=0.7"
        )
        .fromTo(
          "[data-hero-fade]",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" },
          "-=0.8"
        );

      // scrub choreography — head out, beats mask through, reveal in
      const scrub = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true },
      });
      scrub.to("[data-hero-head]", { opacity: 0, y: -40, duration: 0.06 }, 0.05);
      scrub.to("[data-cue]", { opacity: 0, duration: 0.04 }, 0.04);
      BEATS.forEach((_, i) => {
        const lines = gsap.utils.toArray<HTMLElement>(`[data-beat="${i}"] [data-line]`);
        scrub
          .fromTo(lines, { yPercent: 120 }, { yPercent: 0, stagger: 0.02, duration: 0.05 }, BEATS[i].at[0])
          .to(lines, { yPercent: -120, stagger: 0.02, duration: 0.05 }, BEATS[i].at[1]);
      });
      const reveal = gsap.utils.toArray<HTMLElement>("[data-reveal] [data-line]");
      scrub.fromTo(reveal, { yPercent: 120 }, { yPercent: 0, stagger: 0.03, duration: 0.06 }, 0.86);
      scrub.fromTo("[data-reveal-sub]", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 0.92);
      scrub.to("[data-hud]", { opacity: 0, duration: 0.04 }, 0.95);
    }, section);

    return () => {
      gsap.ticker.remove(tick);
      releaseVideo();
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("canplay", onCanPlay);
      window.removeEventListener("wheel", onFirstInput);
      window.removeEventListener("touchmove", onFirstInput);
      window.removeEventListener("keydown", onFirstInput);
      trigger.kill();
      ctx.revert();
    };
  }, [BEATS]);

  return (
    <section ref={sectionRef} id="top" className="relative h-[440vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-obsidian">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://smartduke.studio/demo/vesper/img/poster.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <video
          ref={videoRef}
          src="https://smartduke.studio/demo/vesper/film.mp4"
          muted
          playsInline
          preload="auto"
          aria-label="The assembly of the Vesper Masterpiece — from scattered components to the finished timepiece"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
        {/* the film lives on black — only a whisper of edge shading */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian/80 to-transparent" />

        {/* opening */}
        <div data-hero-head className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          {/* soft ink pool so the type reads over the bright movement */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[75vh] w-[min(92vw,940px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(8,8,10,0.9),rgba(8,8,10,0.55)_42%,transparent_72%)]"
          />
          <div data-hero-fade className="relative mb-7 flex items-center gap-5">
            <span className="h-px w-12 bg-gold/50" />
            <p className="whitespace-nowrap text-[11px] uppercase tracking-[0.6em] text-gold">
              {t.heroEyebrow}
            </p>
            <span className="h-px w-12 bg-gold/50" />
          </div>
          <h1 ref={titleRef} className="font-vesper text-[clamp(2.6rem,7vw,6rem)] font-light leading-[1.02] [text-shadow:0_2px_40px_rgba(8,8,10,0.85)]">
            {t.heroTitleA}
            <br />
            <span className="italic text-gold">{t.heroTitleEm}</span>
            {t.heroTitleDot}
          </h1>
          <span data-hero-underline className="mt-6 block h-px w-40 origin-center scale-x-0 bg-gold/70" />
          <p data-hero-fade className="mt-7 max-w-md text-sm font-light leading-relaxed text-porcelain/70">
            {t.heroSub}
          </p>
        </div>

        {/* the beats mask through as the movement forms */}
        {BEATS.map((b, i) => (
          <div key={i} data-beat={i} className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
            <h2 className="font-vesper text-[clamp(1.8rem,4.6vw,3.6rem)] font-light leading-[1.12]">
              {b.lines.map((l, j) => (
                <span key={j} className="block overflow-hidden">
                  <span data-line className="inline-block [text-shadow:0_2px_30px_rgba(8,8,10,0.9)]">
                    {l}
                  </span>
                </span>
              ))}
            </h2>
          </div>
        ))}

        {/* the reveal */}
        <div data-reveal className="pointer-events-none absolute inset-x-0 bottom-[12%] z-10 text-center">
          <span className="block overflow-hidden">
            <span data-line className="inline-block font-vesper text-[clamp(2.4rem,8vw,7rem)] font-light uppercase tracking-[0.08em] [text-shadow:0_2px_40px_rgba(8,8,10,0.9)]">
              {t.revealTitle}
            </span>
          </span>
          <p data-reveal-sub className="mt-4 text-[11px] uppercase tracking-[0.5em] text-gold opacity-0">
            {t.revealSub}
          </p>
        </div>

        {/* HUD: component counter + progress hairline */}
        <div data-hud className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
          <span className="text-[9px] uppercase tracking-[0.4em] text-ash">{t.hudLabel}</span>
          <span className="font-vesper text-5xl font-light tabular-nums text-porcelain">
            <span ref={countRef}>000</span>
            <span className="text-lg text-ash"> / 319</span>
          </span>
          <div className="mt-2 h-32 w-px bg-porcelain/15">
            <span ref={barRef} className="block h-full w-full origin-top scale-y-0 bg-gold" />
          </div>
        </div>

        {/* scroll cue — a real button: jumps to the manifesto */}
        <button
          type="button"
          data-cue
          data-hero-fade
          onClick={() => scrollToSection("calibre")}
          className="absolute bottom-9 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-ash">{t.cue}</span>
          <span className="relative h-12 w-px overflow-hidden bg-porcelain/15">
            <span className="absolute inset-x-0 top-0 h-4 animate-[cue_1.8s_ease-in-out_infinite] bg-gold" />
          </span>
        </button>
      </div>
    </section>
  );
}
