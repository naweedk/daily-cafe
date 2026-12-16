import { useState } from "react";
import { CAFE_MENU, type CafeMenuItem } from "../data/cafeMenu";
import { CoasterBadge } from "./CoasterBadge";
import { cafeSound } from "../utils/cafeSound";

interface FooterShowcaseProps {
  onSelectDrink: (item: CafeMenuItem) => void;
  onOpenVisit: () => void;
}

const FOOTER_LINKS = [
  { label: "OUR MENU", href: "#menu-slider" },
  { label: "ABOUT", href: "#story" },
  { label: "RITUALS", href: "#giant-rituals" },
  { label: "VISIT", href: "#visit", action: "visit" as const },
];

export function FooterShowcase({ onSelectDrink, onOpenVisit }: FooterShowcaseProps) {
  const [bouncedId, setBouncedId] = useState<string | null>(null);

  const triggerBounce = (id: string, item?: CafeMenuItem) => {
    cafeSound.playClink(820);
    setBouncedId(id);
    setTimeout(() => setBouncedId(null), 500);
    if (item) {
      onSelectDrink(item);
    }
  };

  return (
    <>
      {/* Section 5: "LET'S MAKE IT YOURS!" Collage Showcase */}
      <section className="crinkle-surface relative overflow-hidden bg-[#7AC73E] px-5 pt-10 pb-24 text-[#231109] sm:px-10">
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center lg:flex-row lg:items-center">
          {/* Cafe Tray Campaign Photograph */}
          <div className="relative w-full max-w-[540px] overflow-hidden rounded-2xl shadow-[0_28px_60px_rgba(12,35,3,0.36)]">
            <img
              src="/images/cafe-tray-showcase.jpg"
              alt="Daily Pour tray filled with matcha latte, yuzu espresso tonic, pastries, and roasted beans"
              className="h-[340px] w-full object-cover sm:h-[420px]"
            />
          </div>

          {/* Overlapping Taped Orange Kinetic Card matching SweetTape's `.stick-card` */}
          <div className="relative z-20 -mt-10 w-full max-w-[440px] rounded-xl bg-[#FF7A3D] p-8 text-[#231109] shadow-[0_24px_50px_rgba(35,17,9,0.35)] lg:-ml-20 lg:mt-16 sm:p-10">
            {/* Translucent wide packing tape at top-right */}
            <div className="tape-strip tape-strip-kraft absolute -top-6 right-8 h-12 w-40 rotate-[-4deg] rounded-[2px]" />

            <h2 className="font-heading text-5xl font-extrabold uppercase leading-[0.86] tracking-[-0.025em] sm:text-6xl lg:text-[68px]">
              LET&apos;S
              <br />
              MAKE IT
              <br />
              YOURS!
            </h2>
            <p className="font-script mt-3 text-xl font-normal text-[#231109]/90">
              For every quiet table that lingers.
            </p>
          </div>
        </div>
      </section>

      {/* Curved Dark Espresso Transition into Footer */}
      <div className="bg-[#7AC73E]">
        <div className="curve-hill-top h-[8vw] min-h-[54px] w-full bg-[#231109]" aria-hidden="true" />
      </div>

      {/* Footer matching SweetTape's `footer.site-footer` */}
      <footer className="crinkle-surface relative overflow-hidden bg-[#231109] px-5 pt-10 pb-8 text-[#FF7A3D] sm:px-10">
        {/* 4-Column Nav with Dot Indicators */}
        <nav aria-label="Footer" className="relative z-20 mx-auto max-w-6xl">
          <ul className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label} className="flex flex-col items-center">
                <a
                  href={link.href}
                  onClick={(e) => {
                    cafeSound.playClink(740);
                    if (link.action === "visit") {
                      e.preventDefault();
                      onOpenVisit();
                    }
                  }}
                  className="group inline-flex flex-col items-center gap-2 transition hover:text-[#FFB61D]"
                >
                  <span className="font-heading text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                    {link.label}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#7AC73E] transition-transform duration-300 group-hover:scale-150" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Centered Brand Emblem + Massive POUR FOR YOU Headline + Interactive Bouncing Coasters */}
        <div className="relative z-10 mx-auto mt-14 flex min-h-[340px] max-w-6xl flex-col items-center justify-center sm:min-h-[410px]">
          {/* Centered Stamp */}
          <div className="-rotate-2 rounded-full border-2 border-[#FF7A3D] bg-[#231109] px-6 py-2 shadow-lg">
            <div className="flex flex-col items-center leading-[0.86]">
              <span className="font-heading text-xl font-extrabold text-[#FFF8EE]">DAILY</span>
              <span className="font-heading text-xl font-extrabold text-[#FFB61D]">POUR</span>
            </div>
          </div>

          <h2 className="font-heading mt-1 select-none text-center text-[17vw] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] text-[#7AC73E] sm:text-[13vw] lg:text-[175px]">
            <span className="block">POUR</span>
            <span className="block">FOR YOU</span>
          </h2>

          {/* Scattered Interactive Bouncy Coaster Discs matching `.footer-balls` */}
          <div className="pointer-events-none absolute inset-0">
            <button
              type="button"
              onClick={() => triggerBounce("b0", CAFE_MENU[2])}
              aria-label="Open Brown Sugar Cortado"
              className={`pointer-events-auto absolute left-[4%] top-[24%] hidden sm:block transition-transform duration-300 hover:scale-110 hover:-rotate-6 ${
                bouncedId === "b0" ? "-translate-y-6 scale-110" : ""
              }`}
            >
              <CoasterBadge item={CAFE_MENU[2]} size={135} className="-rotate-12" />
            </button>

            <button
              type="button"
              onClick={() => triggerBounce("b1", CAFE_MENU[3])}
              aria-label="Open Black Sesame Latte"
              className={`pointer-events-auto absolute left-[18%] bottom-[4%] hidden md:block transition-transform duration-300 hover:scale-110 ${
                bouncedId === "b1" ? "-translate-y-6 scale-110" : ""
              }`}
            >
              <CoasterBadge item={CAFE_MENU[3]} size={130} className="rotate-6" />
            </button>

            <button
              type="button"
              onClick={() => triggerBounce("b2", CAFE_MENU[4])}
              aria-label="Open Cloud Brioche"
              className={`pointer-events-auto absolute left-[46%] bottom-[-6%] hidden lg:block transition-transform duration-300 hover:scale-110 ${
                bouncedId === "b2" ? "-translate-y-6 scale-110" : ""
              }`}
            >
              <CoasterBadge item={CAFE_MENU[4]} size={135} className="-rotate-3" />
            </button>

            <button
              type="button"
              onClick={() => triggerBounce("b3", CAFE_MENU[5])}
              aria-label="Open Cold Brew Float"
              className={`pointer-events-auto absolute right-[15%] bottom-[12%] hidden sm:block transition-transform duration-300 hover:scale-110 ${
                bouncedId === "b3" ? "-translate-y-6 scale-110" : ""
              }`}
            >
              <CoasterBadge item={CAFE_MENU[5]} size={135} className="rotate-12" />
            </button>

            {/* Social / Quick Action Discs */}
            <button
              type="button"
              onClick={() => {
                cafeSound.playClink(900);
                onOpenVisit();
              }}
              aria-label="Hours & Address"
              className="pointer-events-auto absolute right-[3%] top-[24%] hidden sm:grid h-24 w-24 place-items-center rounded-full bg-[#7AC73E] font-heading text-sm font-extrabold uppercase tracking-wider text-[#1E4205] shadow-xl transition hover:scale-110 hover:rotate-6"
            >
              HOURS ↗
            </button>
          </div>
        </div>

        <p className="relative z-20 mt-10 text-center text-xs font-medium text-[#FFF6E8]/75">
          Copyright © 2026 Daily Pour Coffee &amp; Bakehouse · Roasted Small-Batch Daily
        </p>
      </footer>
    </>
  );
}
