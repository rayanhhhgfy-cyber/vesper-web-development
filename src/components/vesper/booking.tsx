"use client";

import { useEffect, useState } from "react";
import { BOOKING_KEY, TIME_SLOTS, todayLocal } from "@/i18n";
import { useVesper } from "./vesper-context";

/* The private-viewing reservation form. Name + date + time + viewing
   type + guests, validated, confirmed with a reference and saved in
   the browser — the same contract as Tall Order's booking form. */

type Booking = {
  name: string;
  date: string;
  time: string;
  guests: number;
  type: "atelier" | "video";
  ref: string;
};

export function BookingModal() {
  const { t, bookingOpen, closeBooking } = useVesper();
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [guests, setGuests] = useState(1);
  const [type, setType] = useState<"atelier" | "video">("atelier");
  const [need, setNeed] = useState(false);
  const [done, setDone] = useState<Booking | null>(null);

  useEffect(() => {
    if (!bookingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bookingOpen, closeBooking]);

  const close = () => {
    closeBooking();
    // Let the veil fade out before resetting the form state.
    window.setTimeout(() => {
      setDone(null);
      setNeed(false);
      setName("");
      setDate("");
      setGuests(1);
      setType("atelier");
    }, 350);
  };

  const submit = () => {
    if (!name.trim() || !date) {
      setNeed(true);
      return;
    }
    const booking: Booking = {
      name: name.trim(),
      date,
      time,
      guests,
      type,
      ref: `VS-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}`,
    };
    try {
      window.localStorage.setItem(BOOKING_KEY, JSON.stringify(booking));
    } catch {
      /* storage unavailable — the confirmation still shows */
    }
    setDone(booking);
  };

  return (
    <div
      className={`vesper-veil${bookingOpen ? " is-open" : ""}`}
      onClick={close}
      aria-hidden={!bookingOpen}
    >
      <div
        className="vesper-modal"
        role="dialog"
        aria-modal="true"
        aria-label={t.bookTitle}
        onClick={(e) => e.stopPropagation()}
      >
        {done ? (
          <>
            <h2>{t.bookedTitle}</h2>
            <p>
              {done.name} · {done.date} · {done.time} ·{" "}
              {done.guests} {done.guests === 1 ? t.guestOne : t.guestMany} ·{" "}
              {done.type === "atelier" ? t.bookTypeAtelier : t.bookTypeVideo}
            </p>
            <p>{t.bookedBody}</p>
            <p className="vesper-ref">
              {t.bookRef}: <strong>{done.ref}</strong>
            </p>
            <div className="vesper-modal-row">
              <button type="button" className="vesper-btn-gold" onClick={close}>
                {t.close}
              </button>
              <button
                type="button"
                className="vesper-btn-ghost"
                onClick={() => {
                  setDone(null);
                  setNeed(false);
                  setName("");
                  setDate("");
                }}
              >
                {t.bookAnother}
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>{t.bookTitle}</h2>
            <p>{t.acquireBody}</p>
            <label className="vesper-field">
              {t.bookName}
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.bookNamePh}
                autoComplete="name"
              />
            </label>
            <div className="vesper-field-row">
              <label className="vesper-field">
                {t.bookDate}
                <input
                  type="date"
                  value={date}
                  min={todayLocal()}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label className="vesper-field">
                {t.bookTime}
                <select value={time} onChange={(e) => setTime(e.target.value)}>
                  {TIME_SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="vesper-field-row">
              <label className="vesper-field">
                {t.bookType}
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as "atelier" | "video")}
                >
                  <option value="atelier">{t.bookTypeAtelier}</option>
                  <option value="video">{t.bookTypeVideo}</option>
                </select>
              </label>
              <label className="vesper-field">
                {t.bookGuests}
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? t.guestOne : t.guestMany}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {need && <p className="vesper-need">{t.bookNeed}</p>}
            <div className="vesper-modal-row">
              <button type="button" className="vesper-btn-gold" onClick={submit}>
                {t.bookSubmit}
              </button>
              <button type="button" className="vesper-btn-ghost" onClick={close}>
                {t.close}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
