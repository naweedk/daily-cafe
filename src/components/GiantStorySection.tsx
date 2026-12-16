import { useEffect, useRef, useState } from "react";
import { CAFE_MENU } from "../data/cafeMenu";
import { CoasterBadge } from "./CoasterBadge";
import { cafeSound } from "../utils/cafeSound";

interface GiantChapter {
  index: string;
  title: string;
  note: string;
  photo: string;
  coasterLeft: number;
  coasterRight: number;
}

const CHAPTERS: GiantChapter[] = [
  {
    index: "01",
    title: "TO BREW",
    note: "every good morning\nstarts poured slow.",
    photo: "/images/cafe-pour-over.jpg",
    coasterLeft: 0,
    coasterRight: 2,
  },
  {
    index: "02",
    title: "TO BAKE",
    note: "cultured butter pulled\nwarm from the deck.",
    photo: "/images/cafe-pastry.jpg",
    coasterLeft: 4,
    coasterRight: 1,
  },
  {
    index: "03",
    title: "TO GATHER",
    note: "from our bar\nto your corner table.",
    photo: "/images/cafe-cortado.jpg",
    coasterLeft: 5,
    coasterRight: 3,
  },
];

/**
 * Matches SweetTape's `.giant-pinning` horizontal editorial chapter track (`WHY WE EXIST`):
 * sticky full-viewport stage that glides laterally across `TO BREW`, `TO BAKE`, and `TO GATHER`
 * as the visitor scrolls down, plus clickable chapter pills.
 */
export function GiantStorySection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const raw = -rect.top / maxScroll;
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpToChapter = (idx: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    cafeSound.playClink(700 + idx * 80);
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetTop = el.offsetTop + (idx / (CHAPTERS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  // Horizontal translation spans 0 -> -66.66% (3 chapters)
  const translatePct = progress * 66.666;
  const activeChapter = Math.min(2, Math.floor(progress * 2.99));

  return (
    <section
      id="giant-rituals"
      ref={wrapperRef}
      className="crinkle-surface relative bg-[#7AC73E] text-[#1E4205]"
      style={{ height: "270vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-16 pb-10 sm:pt-20">
        {/* Top Centered Eyebrow + Condensed Statement */}
        <div className="relative z-20 mx-auto max-w-3xl px-4 text-center">
          <div className="mb-2 flex items-center justify-center gap-2">
            <span className="dotted-v h-4 text-[#1E4205]" />
            <h5 className="font-heading text-xs font-extrabold uppercase tracking-widest sm:text-sm">
              WHY WE EXIST
            </h5>
          </div>
          <h2 className="font-heading text-4xl font-extrabold uppercase leading-[0.88] tracking-[-0.025em] sm:text-6xl">
            WE&apos;RE HERE
            <br />
            FOR THE EVERYDAY
            <br />
            RITUALS.
          </h2>
        </div>

        {/* Horizontal Scrolling Giant Typography Ribbon (`TO BREW` / `TO BAKE` / `TO GATHER`) */}
        <div className="relative flex flex-1 items-center overflow-hidden">
          <div
            className="flex w-[300vw] items-center will-change-transform transition-transform duration-100 ease-out"
            style={{ transform: `translate3d(-${translatePct}%, 0, 0)` }}
          >
            {CHAPTERS.map((ch) => (
              <div
                key={ch.index}
                className="relative flex w-[100vw] shrink-0 items-center justify-center px-6 sm:px-16"
              >
                {/* Hand-drawn oval index stamp (`01`, `02`, `03`) */}
                <div className="relative flex items-center gap-4 sm:gap-8">
                  <div className="hidden sm:grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[#1E4205] font-script text-2xl font-bold rotate-[-8deg]">
                    {ch.index}
                  </div>

                  <div className="relative flex items-center">
                    <h3 className="font-heading select-none whitespace-nowrap text-[20vw] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] sm:text-[18vw] lg:text-[230px]">
                      {ch.title}
                    </h3>

                    {/* Taped Overlapping Craft Card sitting right over the middle glyph */}
                    <div className="absolute left-[43%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                      <div className="relative -rotate-3 rounded-2xl bg-[#FFF8EE]/25 p-1 shadow-[0_24px_45px_rgba(15,40,4,0.38)]">
                        <div className="tape-strip tape-strip-kraft absolute -top-5 left-1/2 h-9 w-28 -translate-x-1/2 rotate-2 rounded-[2px] z-30" />
                        <img
                          src={ch.photo}
                          alt={ch.title}
                          className="h-[130px] w-[130px] rounded-xl object-cover sm:h-[210px] sm:w-[210px] lg:h-[240px] lg:w-[240px]"
                        />
                      </div>

                      {/* Script caption below card matching SweetTape's handwritten annotation */}
                      <div className="mt-2 ml-4 flex items-start gap-2">
                        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
                          <path d="M12 2 L12 22 M3 10 L24 10" stroke="#1E4205" strokeWidth="1.8" />
                        </svg>
                        <p className="font-script whitespace-pre-line text-sm leading-tight text-[#1E4205] sm:text-base">
                          {ch.note}
                        </p>
                      </div>
                    </div>

                    {/* Orbiting Coaster Stamps flanking chapter headline */}
                    <div className="pointer-events-none absolute -right-12 -top-10 hidden sm:block animate-float-gentle z-30">
                      <CoasterBadge item={CAFE_MENU[ch.coasterLeft]} size={135} />
                    </div>
                    <div className="pointer-events-none absolute left-[62%] -bottom-12 hidden md:block animate-spin-slow z-30">
                      <CoasterBadge item={CAFE_MENU[ch.coasterRight]} size={120} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Chapter Dots at Bottom */}
        <div className="relative z-20 flex items-center justify-center gap-3 px-4">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.index}
              type="button"
              onClick={() => jumpToChapter(idx)}
              className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                activeChapter === idx
                  ? "bg-[#1E4205] text-[#DDFB7A] shadow-md scale-105"
                  : "border border-[#1E4205]/40 text-[#1E4205] hover:bg-[#1E4205]/10"
              }`}
            >
              {ch.index} · {ch.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
