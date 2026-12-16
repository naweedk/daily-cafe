import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CAFE_MENU, type CafeMenuItem } from "../data/cafeMenu";
import { CoasterBadge } from "./CoasterBadge";
import { MenuCupCanvas } from "./MenuCupCanvas";
import { cafeSound } from "../utils/cafeSound";

interface MenuSliderSectionProps {
  onExplore: (item: CafeMenuItem) => void;
}

/**
 * Full-viewport multi-theme interactive slider reproducing `.tape-slider-parent`:
 * - Paint-sweep background color transition between 6 cafe drinks & pastries
 * - Giant layered typography (`THE EARTHY`, `THE BRIGHT`, `THE VELVET`, ...)
 * - Two masking-taped polaroid cafe shots flanking center 3D object
 * - Rotating dotted EXPLORE stamp button
 * - Bottom-right "PICK IT!" orbital coaster switcher track
 */
export function MenuSliderSection({ onExplore }: MenuSliderSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [sweepKey, setSweepKey] = useState(0);

  const current = CAFE_MENU[activeIndex];
  const prev = CAFE_MENU[prevIndex];

  const selectIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + CAFE_MENU.length) % CAFE_MENU.length;
    if (wrapped === activeIndex) return;
    cafeSound.playPaperPeel();
    setPrevIndex(activeIndex);
    setActiveIndex(wrapped);
    setSweepKey((k) => k + 1);
  };

  return (
    <section
      id="menu-slider"
      className="crinkle-surface relative min-h-[100svh] overflow-hidden py-16 sm:py-20 transition-colors duration-500"
      style={{
        backgroundColor: prev.palette.bg,
        color: current.palette.ink,
      }}
    >
      {/* Animated Radial Paint Sweep Transition Overlay */}
      <div
        key={`sweep-${sweepKey}`}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 animate-arc-sweep"
        style={{ backgroundColor: current.palette.bg }}
      />

      <div className="relative z-20 mx-auto flex min-h-[82vh] max-w-[1440px] flex-col justify-between px-5 sm:px-10">
        {/* Top Centered Eyebrow Tag matching "MEET THE ONE WHO STICKS" */}
        <div className="flex justify-center">
          <div
            className="inline-flex items-center gap-2 rounded px-3 py-1.5 shadow-sm transition-colors duration-500"
            style={{
              backgroundColor: current.palette.tagBg,
              color: current.palette.tagInk,
            }}
          >
            <span className="dotted-v h-4 opacity-75" />
            <span className="font-heading text-xs font-extrabold uppercase tracking-wider sm:text-sm">
              {current.eyebrow}
            </span>
          </div>
        </div>

        {/* Centerpiece Stage */}
        <div className="relative my-6 flex flex-1 flex-col items-center justify-center">
          {/* Giant Layered Background Typography ("THE EARTHY", "THE BRIGHT", etc.) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none"
            style={{ color: current.palette.word }}
          >
            <span className="font-heading text-[18vw] font-extrabold uppercase leading-[0.78] tracking-[-0.04em] sm:text-[14vw] lg:text-[175px]">
              THE
            </span>
            <span className="font-heading -mt-2 text-[22vw] font-extrabold uppercase leading-[0.8] tracking-[-0.04em] sm:text-[17vw] lg:text-[230px]">
              {current.word.toUpperCase()}
            </span>
          </div>

          {/* Left Taped Cafe Polaroid Card */}
          <div className="pointer-events-auto absolute left-2 top-8 hidden -rotate-6 sm:block lg:left-[12%] lg:top-10 z-20 transition-transform duration-500 hover:rotate-0 hover:scale-105">
            <div className="relative rounded-2xl bg-[#FFF8EE]/20 p-1 shadow-[0_20px_40px_rgba(0,0,0,0.28)]">
              <div
                className={`tape-strip tape-strip-${current.tapeStyle} absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 rotate-2 rounded-[2px] z-30`}
              />
              <img
                src={current.photos[0]}
                alt={current.name}
                className="h-[145px] w-[145px] rounded-xl object-cover lg:h-[185px] lg:w-[185px]"
              />
            </div>
          </div>

          {/* Right Taped Cafe Polaroid Card */}
          <div className="pointer-events-auto absolute right-4 bottom-12 hidden rotate-[8deg] sm:block lg:right-[15%] lg:bottom-8 z-20 transition-transform duration-500 hover:rotate-0 hover:scale-105">
            <div className="relative rounded-2xl bg-[#FFF8EE]/20 p-1 shadow-[0_20px_40px_rgba(0,0,0,0.28)]">
              <div
                className={`tape-strip tape-strip-${current.tapeStyle} absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 -rotate-3 rounded-[2px] z-30`}
              />
              <img
                src={current.photos[1]}
                alt={`${current.name} craft shot`}
                className="h-[145px] w-[145px] rounded-xl object-cover lg:h-[185px] lg:w-[185px]"
              />
            </div>
          </div>

          {/* Circular Dotted Rotating EXPLORE Stamp Button */}
          <button
            type="button"
            onClick={() => {
              cafeSound.playClink(860);
              onExplore(current);
            }}
            aria-label={`Explore ${current.name}`}
            className="group relative z-30 -mb-14 ml-36 sm:ml-56 grid h-24 w-24 place-items-center rounded-full bg-[#FFF8EE] text-[#231109] shadow-2xl transition duration-300 hover:scale-110 sm:h-28 sm:w-28"
          >
            <svg
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-1 animate-spin-slow"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#231109"
                strokeWidth="2.5"
                strokeDasharray="3 5"
              />
            </svg>
            <div className="flex flex-col items-center leading-none">
              <span className="font-heading text-lg font-extrabold tracking-tight sm:text-xl">
                EXPLORE
              </span>
              <span
                className="mt-1 grid h-5 w-5 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ backgroundColor: current.palette.bg, color: current.palette.ink }}
              >
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.6]" />
              </span>
            </div>
          </button>

          {/* Center Interactive 3D Medallion / Drink Model */}
          <div className="relative z-20">
            <MenuCupCanvas item={current} onSpin={() => cafeSound.playClink(740)} />
          </div>
        </div>

        {/* Bottom Row: Left Tags & Copy + Center/Right "PICK IT!" Orbital Coaster Switcher */}
        <div className="relative z-30 mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Left Vertical Tasting Note Pills & Copy */}
          <div className="max-w-sm">
            <div className="mb-4 flex flex-col items-start gap-1.5">
              {current.tags.map((tag) => (
                <div
                  key={tag}
                  className="inline-flex items-center gap-2 rounded px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide shadow-sm transition-colors duration-300"
                  style={{
                    backgroundColor: current.palette.tagBg,
                    color: current.palette.tagInk,
                  }}
                >
                  <span className="dotted-v h-3 opacity-70" />
                  <span className="font-heading">{tag}</span>
                </div>
              ))}
            </div>

            <div className="flex items-baseline gap-3">
              <h3 className="font-heading text-2xl font-extrabold uppercase tracking-tight">
                {current.name}
              </h3>
              <span className="font-heading text-lg font-bold opacity-85">
                ${current.price.toFixed(2)}
              </span>
            </div>

            <p className="mt-2 text-sm font-medium leading-relaxed sm:text-base opacity-95">
              {current.copy}
            </p>
          </div>

          {/* Bottom-Right "PICK IT!" Interactive Coaster Switcher Rail */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-widest opacity-90">
                PICK IT!
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex - 1)}
                  aria-label="Previous drink"
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-current/40 transition hover:scale-110 hover:bg-black/10"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex + 1)}
                  aria-label="Next drink"
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-current/40 transition hover:scale-110 hover:bg-black/10"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {CAFE_MENU.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-label={item.name}
                    aria-pressed={isActive}
                    className={`relative rounded-full p-1 transition-all duration-300 ${
                      isActive ? "scale-110 shadow-xl" : "scale-95 opacity-80 hover:opacity-100 hover:scale-105"
                    }`}
                    style={{
                      backgroundColor: isActive ? item.palette.ring : "transparent",
                    }}
                  >
                    <CoasterBadge item={item} size={62} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Separation Edge */}
      <div
        aria-hidden="true"
        className="curve-hill-top pointer-events-none absolute bottom-0 left-0 h-[8vw] min-h-[54px] w-full bg-[#7AC73E]"
      />
    </section>
  );
}
