"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { LANG_KEY, STRINGS, type Lang, type Strings } from "@/i18n";

/* Shared site state: the active language, and opening the viewing
   reservation modal from anywhere (nav CTA, Acquire section). */

type VesperCtx = {
  lang: Lang;
  t: Strings;
  setLang: (l: Lang) => void;
  bookingOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
};

const Ctx = createContext<VesperCtx | null>(null);

export function VesperProvider({ children }: { children: React.ReactNode }) {
  // Lazy initializer reads the saved choice — same pattern as Tall
  // Order, so Arabic visitors never see the page flash in English.
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return window.localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  });
  const [bookingOpen, setBookingOpen] = useState(false);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(LANG_KEY, l);
    } catch {
      /* storage unavailable — the choice just doesn't persist */
    }
  }, []);

  const value = useMemo<VesperCtx>(
    () => ({
      lang,
      t: STRINGS[lang],
      setLang,
      bookingOpen,
      openBooking: () => setBookingOpen(true),
      closeBooking: () => setBookingOpen(false),
    }),
    [lang, setLang, bookingOpen]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useVesper(): VesperCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useVesper must be used inside VesperProvider");
  return ctx;
}

/* Scroll to a section through Lenis when it owns scrolling, falling
   back to the native smooth scroll, then flash the section. */
export function scrollToSection(id: string) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(`#${id}`, { offset: 0, duration: 1.2 });
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
  flashSection(id);
}

/* Scroll to a section and flash it with a gold ring so the visitor can
   see where they landed. Used by the nav links, the hero scroll cue
   and the footer links. Works with Lenis: the anchor jump is native,
   the flash is just a class on the target for 1.6s. */
export function flashSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("vesper-flash");
  // Force a reflow so re-clicking the same link replays the animation.
  void el.offsetWidth;
  el.classList.add("vesper-flash");
  window.setTimeout(() => el.classList.remove("vesper-flash"), 1600);
}
