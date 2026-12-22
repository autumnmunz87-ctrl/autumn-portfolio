"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const APP_URL = "/digi-timer/index.html";

function popOut() {
  window.open(APP_URL, "digi-timer", "popup,width=340,height=520");
}

export default function DigiTimerCard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("case-study-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.classList.remove("case-study-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="grid w-full grid-cols-1 gap-x-[26px] gap-y-[52px] min-[809px]:grid-cols-2">
        <button type="button" onClick={() => setOpen(true)} className="group block w-full cursor-pointer text-left">
          <div className="relative flex aspect-[1056/560] items-center justify-center overflow-hidden rounded-[24px] bg-[#e9a9a9]">
            <Image
              src="/digi-timer/assets/redesign/device-egg-3.png"
              alt="Digi-Timer"
              width={246}
              height={251}
              className="h-[82%] w-auto transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              style={{ imageRendering: "pixelated" }}
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-primary-white/95 px-3 py-1.5 text-[11px] font-medium tracking-[0.02em] text-primary-black shadow-sm">
              <span>Digi-Timer</span>
              <span className="text-primary-black/60">•</span>
              <span>2026</span>
            </span>
          </div>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal aria-label="Digi-Timer" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-primary-black/60 backdrop-blur-sm" aria-hidden />
          <div
            className="absolute left-1/2 top-1/2 max-h-[calc(100vh-3rem)] w-[85vw] max-w-[960px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[24px] bg-primary-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close modal"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-primary-black/10 bg-primary-white text-foreground-muted shadow-sm"
            >
              ✕
            </button>
            <div className="flex flex-col items-center gap-8 px-6 pb-8 pt-16 min-[809px]:flex-row min-[809px]:justify-between min-[809px]:px-10 min-[809px]:py-16">
              <div className="max-w-sm">
                <h2 className="text-3xl text-primary-black">Digi-Timer</h2>
                <p className="mt-2 text-foreground-muted">A focus timer desktop app</p>
                <p className="mt-6 text-sm text-primary-black">
                  Focus long enough to hatch a digital creature. Pick a time, press start, and watch the egg crack as you work.
                </p>
                <button
                  type="button"
                  onClick={popOut}
                  className="mt-6 rounded-full bg-[#a8353f] px-5 py-2.5 text-sm text-[#fff8f6] shadow-md transition-opacity hover:opacity-90"
                >
                  Pop out timer ↗
                </button>
                <p className="mt-6 text-xs text-foreground-muted">Personal project. Digimon belongs to Bandai.</p>
              </div>
              <iframe
                src={APP_URL}
                title="Digi-Timer"
                width={340}
                height={520}
                className="max-w-full shrink-0 rounded-xl border-0 shadow-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
