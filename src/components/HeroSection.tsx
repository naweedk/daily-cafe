import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { HeroCafeCanvas } from "./HeroCafeCanvas";
import { cafeSound } from "../utils/cafeSound";

export function HeroSection() {
  const [soundOn, setSoundOn] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleSound = () => {
    const next = cafeSound.toggle();
    setSoundOn(next);
  };

  // Unrolling espresso receipt strip extending downward cleanly on scroll
  const streamHeight = Math.min(340, 60 + scrollY * 0.55);

  return (
    <section
      id="hero"
      className="crinkle-surface relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FF7A3D] text-[#231109]"
    >
      {/* Top Bar Info */}
      <div className="relative z-20 flex items-start justify-between px-5 pt-4 sm:px-8 sm:pt-5">
        <div className="flex items-start gap-2.5">
          <span className="dotted-v mt-0.5 h-8 text-[#231109]" />
          <p className="font-heading text-xs font-extrabold uppercase leading-[1.08] tracking-tight sm:text-sm">
            BREWED WITH YOU EVERY
            <br />
            MORNING SINCE DAY ONE
          </p>
        </div>
      </div>

      {/* Center Lockup matching SweetTape's WE'RE [LOGO] HERE TO + Giant Tilted Display Headline */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-2 pb-16 sm:pt-4">
        <div className="mb-1 flex items-center justify-center gap-3 sm:gap-5">
          <span className="font-heading text-base font-extrabold tracking-tight sm:text-2xl">
            WE&apos;RE
          </span>

          {/* Arched Cafe Emblem Stamp */}
          <div className="relative -rotate-2 rounded-[999px] border-[3px] border-[#231109] bg-[#231109] px-5 py-1.5 shadow-[0_6px_0_rgba(35,17,9,0.25)] sm:px-7 sm:py-2">
            <span className="absolute -right-4 top-0 font-heading text-[10px] font-bold text-[#231109]">
              TM
            </span>
            <div className="flex flex-col items-center leading-[0.86]">
              <span className="font-heading text-xl font-extrabold tracking-tight text-[#FFF8EE] sm:text-3xl">
                DAILY
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-[#FFB61D] sm:text-3xl">
                POUR
              </span>
            </div>
          </div>

          <span className="font-heading text-base font-extrabold tracking-tight sm:text-2xl">
            HERE TO
          </span>
        </div>

        {/* Giant Condensed Kinetic Display Letters */}
        <h1
          aria-label="POUR FOR YOU"
          className="font-heading select-none text-center font-extrabold uppercase tracking-[-0.03em] leading-[0.82]"
        >
          <span className="block text-[21vw] sm:text-[13.8vw] lg:text-[185px]">
            {"POUR".split("").map((ch, i) => (
              <span key={`p-${i}`} className="tilted-char">
                {ch}
              </span>
            ))}
          </span>
          <span className="block text-[20vw] sm:text-[13.4vw] lg:text-[180px]">
            {"FOR\u00A0YOU".split("").map((ch, i) => (
              <span key={`f-${i}`} className="tilted-char">
                {ch}
              </span>
            ))}
          </span>
        </h1>
      </div>

      {/* Bottom Curved Dark Espresso Horizon + 3D Roll/Medallion + Receipt Stream */}
      <div className="relative z-20 mt-auto w-full">
        {/* SweetTape signature inverted hill curve rising into espresso ground */}
        <div
          className="curve-hill-top h-[9vw] min-h-[70px] w-full bg-[#231109]"
          aria-hidden="true"
        />
        <div className="h-10 w-full bg-[#231109]" aria-hidden="true" />

        {/* Centered 3D Canister Puck */}
        <div className="pointer-events-auto absolute left-1/2 bottom-2 -translate-x-1/2 z-30">
          <HeroCafeCanvas onCupClick={() => cafeSound.playClink(690)} />
        </div>

        {/* Translucent Cream Coffee-Menu Strip unrolling cleanly below center object */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-[88%] z-10 -translate-x-1/2 overflow-hidden transition-all duration-200 ease-out ${
            scrollY > 12 ? "opacity-100" : "opacity-0"
          }`}
          style={{ width: "86px", height: `${streamHeight}px` }}
        >
          <div className="h-full w-full bg-gradient-to-b from-[#FFE6C4]/55 via-[#FFE6C4]/35 to-[#FFE6C4]/15 backdrop-blur-[1px] border-x border-[#FFF6E8]/20">
            <div className="flex flex-col items-center gap-6 py-6 text-[9px] font-extrabold tracking-[0.2em] text-[#FFF6E8]/40 font-heading uppercase">
              <span>SINGLE ORIGIN</span>
              <span>BATCH #042</span>
              <span>FRESH PULL</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Right Sound Toggle Capsule (fixed, SweetTape style) */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-label={soundOn ? "Mute cafe ambient sound" : "Enable cafe ambient sound"}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full border-2 border-[#231109] bg-[#FFF8EE] p-1.5 pr-3.5 text-[#231109] shadow-xl transition hover:scale-105 sm:bottom-6 sm:right-6"
      >
        <span
          className={`grid h-7 w-7 place-items-center rounded-full border border-[#231109]/30 transition-colors ${
            soundOn ? "bg-[#7AC73E] text-[#1E4205] animate-spin-slow" : "bg-[#E6D6BC] text-[#231109]"
          }`}
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#231109]" />
        </span>
        {soundOn ? <Volume2 className="h-4 w-4 text-[#231109]" /> : <VolumeX className="h-4 w-4 text-[#231109]/55" />}
      </button>
    </section>
  );
}
