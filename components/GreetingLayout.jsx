
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Heart,
  Sun,
  X,
} from "lucide-react";

const GREETING = {
  id: "guru-nanak-gurpurab-2026",

  startDate: "2026-11-21",
  endDate: "2026-11-24",

  title: "Happy Gurpurab",
  subtitle: "Sri Guru Nanak Dev Ji",

  message:
    "May the teachings of compassion, equality, humility and selfless service bring peace, happiness and kindness to every heart.",

  closing: "Warm wishes to everyone",

  image: "/greet/g-n-d-j.avif",
};

function getIndianDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function DecorativeLights() {
  return (
    <div className="greeting-lights" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </div>
  );
}

function GreetingCard({ side, onClose }) {
  const isLeft = side === "left";

  return (
    <aside
      aria-label="PriceTag HUB Gurpurab greetings"
      className="relative w-full overflow-hidden rounded-2xl border border-amber-200 bg-[#fffaf0] shadow-xl"
    >
      <div className="relative">

        {/* ANIMATED LIGHTS */}
        <DecorativeLights />

        <div className="relative p-3 text-center">

          {/* HEADER */}
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider text-amber-800">
              PRICETAG HUB
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close greeting"
              className="rounded-full p-1 text-amber-800 transition hover:bg-amber-100"
            >
              <X size={14} />
            </button>
          </div>

          {/* FESTIVE IMAGE */}
          <div className="relative mb-3 overflow-hidden rounded-xl border border-amber-200">
            <Image
              src={GREETING.image}
              alt="Festive illustration for Sri Guru Nanak Dev Ji's Gurpurab"
              width={500}
              height={650}
              priority
              className="h-[150px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-amber-950/30 to-transparent" />
          </div>

          {/* GREETING TITLE */}
          <Sparkles
            size={21}
            className="mx-auto mb-2 text-amber-600"
          />

          <h2 className="text-lg font-bold leading-tight text-amber-900">
            {GREETING.title}
          </h2>

          <p className="mt-1 text-xs font-bold leading-5 text-amber-800">
            {GREETING.subtitle}
          </p>

          {/* GREETING MESSAGE */}
          {isLeft ? (
            <p className="mt-3 text-[11px] leading-[1.4rem] text-amber-900">
              {GREETING.message}
            </p>
          ) : (
            <>
              <div className="my-3 flex justify-center gap-3">
                <Sun size={18} className="text-amber-600" />
                <Heart size={18} className="text-rose-500" />
                <Sparkles size={18} className="text-amber-600" />
              </div>

              <p className="text-[11px] font-semibold leading-5 text-amber-900">
                May every home be filled with peace, love and kindness.
              </p>
            </>
          )}

          {/* FOOTER */}
          <div className="mt-4 border-t border-amber-200 pt-3">
            <p className="text-[10px] font-bold text-amber-800">
              {GREETING.closing}
            </p>

            <p className="mt-1 text-[9px] text-amber-700">
              — PriceTag HUB Team
            </p>
          </div>

        </div>
      </div>
    </aside>
  );
}

export default function GreetingLayout({ children }) {
  const [active, setActive] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const today = getIndianDate();

    setActive(
      today >= GREETING.startDate &&
      today <= GREETING.endDate
    );
  }, []);

  const showGreeting = active && !dismissed;

  function closeGreeting() {
    setDismissed(true);
  }

  return (
    <div className="relative min-w-0 flex-1">

      {/* LEFT GREETING CARD */}
      {showGreeting && (
        <div className="pointer-events-none fixed left-4 top-32 z-40 hidden min-[1700px]:block">
          <div className="pointer-events-auto w-[190px]">
            <GreetingCard
              side="left"
              onClose={closeGreeting}
            />
          </div>
        </div>
      )}

      {/* MAIN WEBSITE CONTENT - UNCHANGED */}
      {children}

      {/* RIGHT GREETING CARD */}
      {showGreeting && (
        <div className="pointer-events-none fixed right-4 top-32 z-40 hidden min-[1700px]:block">
          <div className="pointer-events-auto w-[190px]">
            <GreetingCard
              side="right"
              onClose={closeGreeting}
            />
          </div>
        </div>
      )}

    </div>
  );
}
