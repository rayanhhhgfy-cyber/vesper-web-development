"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionProvider } from "@/components/vesper/motion";
import { Preloader } from "@/components/vesper/preloader";
import { Hero } from "@/components/vesper/hero";
import {
  Acquire,
  Anatomy,
  Footer,
  Heart,
  Heritage,
  Manifesto,
  Specs,
  Statement,
  VesperNav,
} from "@/components/vesper/sections";
import { BookingModal } from "@/components/vesper/booking";
import { VesperProvider, useVesper } from "@/components/vesper/vesper-context";

gsap.registerPlugin(ScrollTrigger);

/* The page mounts every section — the template shipped with only the
   hero mounted, so the nav links, the "Reserve a viewing" CTA and the
   footer all pointed at sections that did not exist. The animated
   sections remount when the language changes (key={lang}) so the GSAP
   SplitText reveals re-run on the new copy; the scroll position is
   restored afterwards and the preloader never replays. */
function VesperPageInner() {
  const { lang } = useVesper();
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = scrollRef.current;
    if (saved > 0) {
      // Content remounted — put the visitor back where they were.
      requestAnimationFrame(() => {
        if (window.__lenis) window.__lenis.scrollTo(saved, { immediate: true });
        else window.scrollTo(0, saved);
        ScrollTrigger.refresh();
      });
    }
  }, [lang]);

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <MotionProvider>
        <Preloader />
        <VesperNav />
        <main key={lang} className="relative overflow-x-clip">
          <Hero />
          <Manifesto />
          <Specs />
          <Heart />
          <Anatomy />
          <Heritage />
          <Statement />
          <Acquire />
        </main>
        <Footer />
        <BookingModal />
      </MotionProvider>
    </div>
  );
}

export default function VesperPage() {
  return (
    <VesperProvider>
      <VesperPageInner />
    </VesperProvider>
  );
}
