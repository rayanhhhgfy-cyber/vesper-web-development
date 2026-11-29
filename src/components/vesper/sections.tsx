"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { PARTS, type Part } from "@/i18n";
import { scrollToSection, useVesper } from "./vesper-context";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* ---------------- shared line/soft reveal ---------------- */
function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current!;
    const title = root.querySelector("[data-title]");
    const split = title ? new SplitText(title, { type: "lines", mask: "lines" }) : null;
    const ctx = gsap.context(() => {
      if (split) {
        gsap.fromTo(
          split.lines,
          { yPercent: 115 },
          {
            yPercent: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: title, start: "top 82%", once: true },
          }
        );
      }
      gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-soft]")).forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: Math.min(i * 0.08, 0.4),
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });
    }, root);
    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [ref]);
}

/* ---------------- nav ---------------- */
const NAV_ITEMS = [
  { key: "navCalibre", id: "calibre" },
  { key: "navSpecs", id: "specs" },
  { key: "navHeart", id: "heart" },
  { key: "navAcquire", id: "acquire" },
] as const;

export function VesperNav() {
  const { t, lang, setLang, openBooking } = useVesper();

  useEffect(() => {
    const el = document.querySelector("header[data-nav]");
    const onScroll = () => el?.classList.toggle("bg-obsidian/80", window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header data-nav className="fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors">
      <nav className="flex items-center justify-between px-6 py-5 md:px-12" aria-label={t.navLabel}>
        <button type="button" onClick={toTop} className="font-vesper text-lg tracking-[0.35em] text-porcelain">
          VESPER
        </button>
        <ul className="hidden gap-9 text-[10px] uppercase tracking-[0.3em] text-ash md:flex">
          {NAV_ITEMS.map(({ key, id }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => scrollToSection(id)}
                className="uppercase tracking-[0.3em] transition-colors hover:text-porcelain"
              >
                {t[key]}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            aria-label={t.langLabel}
            className="vesper-lang"
          >
            {t.langShort}
          </button>
          <button
            type="button"
            onClick={openBooking}
            className="border border-gold/40 px-5 py-2 text-[10px] uppercase tracking-[0.28em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
          >
            {t.reserveViewing}
          </button>
        </div>
      </nav>
    </header>
  );
}

/* ---------------- scroll-fill manifesto ---------------- */
export function Manifesto() {
  const { t } = useVesper();
  const ref = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const words = gsap.utils.toArray<HTMLElement>(wordsRef.current!.querySelectorAll("[data-w]"));
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { color: "rgba(139,136,127,0.28)" },
        {
          color: "#ece9e2",
          stagger: 0.5,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 72%", end: "bottom 70%", scrub: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="calibre"
      ref={ref}
      className="relative z-10 mx-auto max-w-4xl px-6 py-[24vh] md:px-10"
    >
      <p className="mb-10 text-center text-[10px] uppercase tracking-[0.5em] text-gold">
        {t.manifestoEyebrow}
      </p>
      <p ref={wordsRef} className="font-vesper text-[clamp(1.6rem,3.6vw,3rem)] font-light leading-[1.35]">
        {t.manifesto.split(" ").map((w, i) => (
          <span key={i} data-w className="inline-block">
            {w}&nbsp;
          </span>
        ))}
      </p>
    </section>
  );
}

/* ---------------- specifications (count-up) ---------------- */
function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const obj = { v: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => (el.textContent = obj.v.toFixed(decimals)),
        }),
    });
    return () => st.kill();
  }, [to, decimals]);
  return <span ref={ref}>0</span>;
}

export function Specs() {
  const { t } = useVesper();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const SPECS = [
    { n: <CountUp to={319} />, unit: t.specUnitComponents, label: t.specLabelComponents },
    { n: <CountUp to={42} />, unit: t.specUnitJewels, label: t.specLabelJewels },
    { n: <CountUp to={72} />, unit: t.specUnitHours, label: t.specLabelHours },
    { n: <CountUp to={28800} />, unit: t.specUnitVph, label: t.specLabelVph },
  ];
  return (
    <section id="specs" ref={ref} className="relative z-10 border-y border-porcelain/10 px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 data-title className="mb-16 font-vesper text-4xl font-light md:text-6xl">
          {t.specsTitleA}
          <br />
          <span className="italic text-gold">{t.specsTitleB}</span>
        </h2>
        <div className="grid gap-px overflow-hidden border border-porcelain/10 bg-porcelain/10 sm:grid-cols-2 lg:grid-cols-4">
          {SPECS.map((s, i) => (
            <div key={i} data-soft className="bg-obsidian px-7 py-10">
              <p className="font-vesper text-5xl font-light tabular-nums text-porcelain md:text-6xl">
                {s.n}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-gold">{s.unit}</p>
              <p className="mt-4 text-sm font-light leading-relaxed text-ash">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- the open heart (pinned macro) ---------------- */
export function Heart() {
  const { t } = useVesper();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      // slow parallax + scale on the macro image while the copy reveals
      gsap.fromTo(
        "[data-heart-img]",
        { scale: 1.15, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      const split = new SplitText("[data-heart-title]", { type: "lines", mask: "lines" });
      gsap.fromTo(
        split.lines,
        { yPercent: 115 },
        {
          yPercent: 0,
          stagger: 0.1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-heart-title]", start: "top 80%", once: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="heart" ref={ref} className="relative z-10 grid min-h-screen items-center gap-0 md:grid-cols-2">
      <div className="relative h-[60vh] overflow-hidden md:h-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-heart-img
          src="https://smartduke.studio/demo/vesper/img/movement.jpg"
          alt="Macro of the Calibre IX movement — gold gears and ruby jewels"
          className="h-full w-full object-cover will-change-transform"
        />
        <div className="vesper-heart-shade pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-obsidian/70" />
      </div>
      <div className="px-8 py-16 md:px-16">
        <p className="mb-5 text-[10px] uppercase tracking-[0.5em] text-gold">{t.heartEyebrow}</p>
        <h2 data-heart-title className="font-vesper text-4xl font-light leading-[1.1] md:text-6xl">
          {t.heartTitleA}
          <br />
          <span className="italic text-gold">{t.heartTitleB}</span>
        </h2>
        <p className="mt-8 max-w-md text-base font-light leading-relaxed text-porcelain/70">
          {t.heartBody}
        </p>
        <div className="mt-10 rule-gold max-w-xs" />
        <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-ash">
          {t.heartNote}
        </p>
      </div>
    </section>
  );
}

/* ---------------- the anatomy (pinned horizontal gallery) ---------------- */
export function Anatomy() {
  const { t, lang } = useVesper();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Part | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  useEffect(() => {
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      // parallax the image inside each panel
      track.querySelectorAll<HTMLElement>("[data-anat-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: true },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="anatomy" className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <p className="absolute left-6 top-24 z-20 text-[10px] uppercase tracking-[0.5em] text-gold md:left-12">
          {t.anatomyEyebrow}
        </p>
        <div ref={trackRef} className="flex h-full w-max">
          {PARTS.map((p) => (
            <article key={p.n} className="relative flex h-screen w-screen items-center justify-center px-6 md:w-[68vw] md:px-14">
              <span
                aria-hidden
                className="pointer-events-none absolute left-4 top-[14%] z-0 select-none font-vesper text-[34vh] font-light leading-none text-porcelain/[0.05] md:left-10"
              >
                {p.n}
              </span>
              <div className="relative z-10 grid w-full max-w-5xl items-center gap-8 md:grid-cols-[1.3fr_1fr] md:gap-14">
                <figure className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-anat-img
                    src={p.img}
                    alt={p.name[lang]}
                    className="aspect-[4/5] w-full scale-110 object-cover"
                  />
                  <figcaption className="mt-3 flex justify-between text-[9px] uppercase tracking-[0.3em] text-ash">
                    <span>
                      {t.studyWord} {p.n}
                    </span>
                    <span className="text-gold">{p.spec[lang].split(" · ")[0]}</span>
                  </figcaption>
                </figure>
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-gold">{p.spec[lang]}</p>
                  <h3 className="font-vesper text-4xl font-light md:text-6xl">{p.name[lang]}</h3>
                  <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-porcelain/70">{p.line[lang]}</p>
                  <button
                    type="button"
                    onClick={() => setActive(p)}
                    className="mt-8 border border-gold/40 px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
                  >
                    {t.viewStudy}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Study detail modal */}
      <div
        className={`vesper-veil${active ? " is-open" : ""}`}
        onClick={() => setActive(null)}
        aria-hidden={!active}
      >
        {active && (
          <div
            className="vesper-modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.name[lang]}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.img} alt={active.name[lang]} className="mb-5 aspect-[16/10] w-full object-cover" />
            <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{active.spec[lang]}</p>
            <h2 className="mt-3">
              {t.studyWord} {active.n} — {active.name[lang]}
            </h2>
            <p>{active.line[lang]}</p>
            <p>{active.detail[lang]}</p>
            <div className="vesper-modal-row">
              <button type="button" className="vesper-btn-gold" onClick={() => setActive(null)}>
                {t.close}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- heritage (clip-path image reveal) ---------------- */
export function Heritage() {
  const { t } = useVesper();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-clip]",
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: "[data-clip]", start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        "[data-clip] img",
        { scale: 1.3 },
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-clip]", start: "top 80%", once: true },
        }
      );
      const split = new SplitText("[data-her-title]", { type: "lines", mask: "lines" });
      gsap.fromTo(
        split.lines,
        { yPercent: 115 },
        { yPercent: 0, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: "[data-her-title]", start: "top 82%", once: true } }
      );
      gsap.utils.toArray<HTMLElement>(ref.current!.querySelectorAll("[data-soft]")).forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, delay: i * 0.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="heritage" ref={ref} className="relative z-10 grid items-center gap-12 px-6 py-28 md:grid-cols-2 md:gap-20 md:px-12 md:py-40">
      <div className="md:pl-10">
        <p data-soft className="mb-5 text-[10px] uppercase tracking-[0.5em] text-gold">{t.heritageEyebrow}</p>
        <h2 data-her-title className="font-vesper text-4xl font-light leading-[1.1] md:text-6xl">
          {t.heritageTitleA}
          <br />
          {t.heritageTitleB} <span className="italic text-gold">{t.heritageTitleC}</span>
        </h2>
        <p data-soft className="mt-8 max-w-md text-base font-light leading-relaxed text-porcelain/70">
          {t.heritageBody1}
        </p>
        <p data-soft className="mt-6 max-w-md text-base font-light leading-relaxed text-porcelain/70">
          {t.heritageBody2}
        </p>
      </div>
      <div data-clip className="relative aspect-[3/4] overflow-hidden [clip-path:inset(0_0_100%_0)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://smartduke.studio/demo/vesper/img/craft.jpg" alt="A watchmaker's view of the assembled calibre in its case" className="h-full w-full object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent" />
      </div>
    </section>
  );
}

/* ---------------- statement (parallax pull-quote) ---------------- */
export function Statement() {
  const { t } = useVesper();
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = videoRef.current!;

    // loop only the final beauty pass — the finished watch turning in the dark
    const LOOP_IN = 7.3;
    const LOOP_OUT = 9.95;
    const onLoop = () => {
      if (video.currentTime >= LOOP_OUT || video.currentTime < LOOP_IN - 0.1) {
        video.currentTime = LOOP_IN;
      }
    };
    const prime = () => {
      video.currentTime = LOOP_IN;
      video.playbackRate = 0.6;
    };
    video.addEventListener("timeupdate", onLoop);
    video.addEventListener("loadedmetadata", prime);
    if (video.readyState >= 1) prime();

    // only play while the quote is on screen (off-screen autoplay is
    // suspended by the browser, and it costs nothing when unseen)
    const io = new IntersectionObserver(
      ([e]) => {
        if (reduced) return;
        if (e.isIntersecting) {
          if (video.currentTime < LOOP_IN || video.currentTime >= LOOP_OUT) video.currentTime = LOOP_IN;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(ref.current!);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stmt-img]",
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
      const split = new SplitText("[data-stmt]", { type: "lines", mask: "lines" });
      gsap.fromTo(split.lines, { yPercent: 115 }, { yPercent: 0, stagger: 0.12, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: ref.current, start: "top 60%", once: true } });
    }, ref);

    return () => {
      video.removeEventListener("timeupdate", onLoop);
      video.removeEventListener("loadedmetadata", prime);
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={ref} className="relative z-10 flex h-[85vh] items-center justify-center overflow-hidden">
      <video
        data-stmt-img
        ref={videoRef}
        src="https://smartduke.studio/demo/vesper/film.mp4"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-obsidian/60" />
      <blockquote data-stmt className="relative z-10 max-w-4xl px-6 text-center font-vesper text-[clamp(1.8rem,4.4vw,3.6rem)] font-light italic leading-[1.2]">
        <span className="block">{t.stmt1}</span>
        <span className="block">{t.stmt2}</span>
        <span className="block">{t.stmt3}</span>
      </blockquote>
    </section>
  );
}

/* ---------------- acquire ---------------- */
export function Acquire() {
  const { t, openBooking } = useVesper();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section id="acquire" ref={ref} className="relative z-10 flex min-h-[90vh] flex-col items-center justify-center px-6 py-28 text-center">
      <p data-soft className="mb-6 text-[10px] uppercase tracking-[0.5em] text-gold">
        {t.acquireEyebrow}
      </p>
      <h2 data-title className="font-vesper text-[clamp(2.6rem,7vw,6rem)] font-light leading-[1.02]">
        {t.acquireTitleA}
        <br />
        <span className="italic text-gold">{t.acquireTitleB}</span>
      </h2>
      <p data-soft className="mt-8 max-w-md text-base font-light leading-relaxed text-porcelain/70">
        {t.acquireBody}
      </p>
      <button
        data-soft
        type="button"
        onClick={openBooking}
        className="mt-12 inline-block border border-gold px-14 py-5 text-[11px] uppercase tracking-[0.4em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
      >
        {t.acquireCta}
      </button>
      <p data-soft className="mt-6 text-[10px] uppercase tracking-[0.3em] text-ash">
        {t.acquireNote}
      </p>
    </section>
  );
}

export function Footer() {
  const { t, lang } = useVesper();
  return (
    <footer className="relative z-10 border-t border-porcelain/10 px-6 pt-14 md:px-12">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="font-vesper text-[clamp(2.5rem,8vw,6rem)] font-light tracking-[0.2em] text-porcelain/90">
            VESPER
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-ash">
            {t.footerTag}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-[10px] uppercase tracking-[0.3em] text-ash md:text-right">
          <a href="mailto:atelier@vesper.watch" className="transition-colors hover:text-gold">
            atelier@vesper.watch
          </a>
          <p>Rue du Rhône 12, Genève</p>
          <p>{t.footerNote}</p>
        </div>
      </div>
      <nav className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-porcelain/10 pt-6 text-[10px] uppercase tracking-[0.3em] text-ash" aria-label={t.navLabel}>
        {NAV_ITEMS.map(({ key, id }) => (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            className="uppercase tracking-[0.3em] transition-colors hover:text-gold"
          >
            {t[key]}
          </button>
        ))}
      </nav>
      {/* Credits — the Arabic line is always shown; the English line
          joins it in English mode. */}
      <div className="vesper-credits">
        <p lang="ar" dir="rtl">
          {t.creditAr}
        </p>
        {lang === "en" && <p>{t.creditEn}</p>}
      </div>
    </footer>
  );
}
