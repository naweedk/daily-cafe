import { useState } from "react";
import { CoasterBadge } from "./CoasterBadge";
import { CAFE_MENU } from "../data/cafeMenu";
import { cafeSound } from "../utils/cafeSound";

const INITIAL_NOTES = [
  { id: "n1", text: "double oat cortado", done: false },
  { id: "n2", text: "warm cardamom bun", done: false },
  { id: "n3", text: "slow five-min pause", done: true },
];

export function ScrapbookSection() {
  const [notes, setNotes] = useState(INITIAL_NOTES);

  const toggleNote = (id: string) => {
    cafeSound.playPaperPeel();
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, done: !n.done } : n)));
  };

  return (
    <section
      id="story"
      className="crinkle-surface relative overflow-hidden bg-[#231109] pt-24 pb-0 text-[#FFF6E8]"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Pinned Sticky Note + Binder Clip + Taped Gouache Card */}
          <div className="relative flex flex-col items-start gap-12 lg:col-span-5">
            {/* Interactive Checkable Cafe Sticky Note */}
            <div className="relative ml-2 sm:ml-10 -rotate-2 rounded-sm bg-[#FFD447] p-6 pt-8 text-[#3A1E05] shadow-[0_18px_36px_rgba(0,0,0,0.45)] w-[240px] sm:w-[270px]">
              {/* Top Masking Tape */}
              <div className="tape-strip tape-strip-cream absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 rotate-1 rounded-[2px]" />

              {/* Metallic Silver Binder Clip on left edge */}
              <div
                aria-hidden="true"
                className="absolute -left-5 bottom-8 flex -rotate-12 items-center"
              >
                <div className="h-7 w-5 rounded-full border-2 border-[#D7D9DF]" />
                <div className="-ml-2 h-8 w-5 rounded-sm bg-gradient-to-b from-[#ECEEF2] via-[#C3C6CE] to-[#9A9EA8] shadow" />
              </div>

              <h3 className="font-heading text-2xl font-extrabold uppercase tracking-tight">
                MORNING SLIP
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm font-script">
                {notes.map((n) => (
                  <li key={n.id} className="border-b border-dotted border-[#3A1E05]/35 pb-1.5">
                    <button
                      type="button"
                      onClick={() => toggleNote(n.id)}
                      className="flex w-full items-center gap-2 text-left transition hover:opacity-80"
                    >
                      <span
                        className={`inline-grid h-3.5 w-3.5 place-items-center rounded-full border border-[#3A1E05] text-[9px] font-bold ${
                          n.done ? "bg-[#3A1E05] text-[#FFD447]" : ""
                        }`}
                      >
                        {n.done ? "✓" : ""}
                      </span>
                      <span className={n.done ? "line-through opacity-60" : ""}>{n.text}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hand-painted Cafe Botanical Postcard taped on cotton paper */}
            <div className="relative -ml-2 -rotate-[8deg] rounded-sm bg-[#FFF8EE] p-2.5 shadow-[0_24px_45px_rgba(0,0,0,0.5)] max-w-[390px] sm:max-w-[440px]">
              <div className="tape-strip tape-strip-cream absolute -top-5 right-8 h-9 w-28 rotate-[12deg]" />
              <img
                src="/images/cafe-gouache-card.jpg"
                alt="Hand-painted cafe botanical postcard with moka pot, lemons, and pastries"
                className="h-[250px] w-full object-cover sm:h-[290px]"
              />
            </div>

            {/* Hand-drawn chalk arrow doodle */}
            <svg
              width="72"
              height="68"
              viewBox="0 0 72 68"
              fill="none"
              className="ml-6 -mt-6 text-[#FF7A3D]"
              aria-hidden="true"
            >
              <path
                d="M14 4 L14 58 M3 34 L62 34 M42 18 C48 26, 48 42, 42 50"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Right Column: Taped Corrugated Kraft Box Menu + Wrapped Pastry Gift Box */}
          <div className="relative lg:col-span-7">
            <div className="relative ml-auto max-w-[660px] bg-[#C69C6D] p-8 pt-12 text-[#5B310B] shadow-[0_24px_50px_rgba(0,0,0,0.5)] sm:p-12 sm:pt-16">
              {/* Kraft paper subtle grain */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply"
                style={{
                  backgroundImage:
                    "radial-gradient(#4a2606 0.8px, transparent 0.8px), radial-gradient(#fff 0.6px, transparent 0.6px)",
                  backgroundSize: "14px 14px",
                  backgroundPosition: "0 0, 7px 7px",
                }}
              />

              {/* Glossy Caramel Packing Tape at top */}
              <div className="tape-strip tape-strip-kraft absolute -top-7 right-0 h-16 w-[82%] rotate-[0.8deg]" />

              {/* Bold Kraft Headline Typography */}
              <h2 className="font-heading relative z-10 text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em] sm:text-6xl lg:text-[68px]">
                MONDAY RUSH,
                <br />
                8AM BRAIN FOG,
                <br />
                RAINY AFTERNOONS,
                <br />
                LAST-MINUTE PAUSE.
                <br />
                WE ALWAYS POUR
                <br />
                FOR YOU.
              </h2>

              <p className="font-script relative z-10 mt-6 max-w-sm text-lg text-[#5B310B]/90 sm:text-xl">
                roasted for quiet mornings. not rushed—just real warmth.
              </p>
            </div>

            {/* Bottom-Right Taped Plaid Bakery Pastry Box matching SweetTape's pink gift box */}
            <div className="relative z-20 -mt-14 ml-auto mr-2 w-[260px] rotate-[-8deg] overflow-hidden rounded-sm shadow-[0_20px_42px_rgba(0,0,0,0.55)] sm:mr-10 sm:w-[340px]">
              {/* Plaid pattern pastry box top */}
              <div
                className="relative h-[190px] w-full p-5 sm:h-[220px]"
                style={{
                  backgroundColor: "#FF5C8D",
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0 28px, transparent 28px 56px), repeating-linear-gradient(0deg, rgba(161,20,66,0.22) 0 28px, transparent 28px 56px)",
                }}
              >
                {/* Cream satin ribbon + bow */}
                <div className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#FFF8EE]/95 shadow-sm" />
                <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-[#FFF8EE]/95 shadow-sm" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="h-9 w-9 rounded-full border-4 border-[#FFF8EE] bg-[#FF5C8D] shadow" />
                </div>
                <div className="absolute bottom-3 left-3 rounded bg-[#FFF8EE] px-2.5 py-1 font-heading text-xs font-extrabold tracking-wide text-[#3F0518]">
                  BAKED 06:30 DAILY
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Wavy Marquee Banner (WHEN MORNINGS GET HECTIC, SOMETHING HAS TO WARM) */}
      <div className="relative z-30 mt-14 w-full overflow-hidden bg-[#FF7A3D] pt-1 pb-2 text-[#231109] shadow-lg -rotate-[1.6deg] scale-[1.03]">
        <div className="flex items-center whitespace-nowrap py-3 animate-marquee">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="flex items-center gap-8 pr-8">
              <span className="font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                WHEN MORNINGS GET HECTIC, SOMETHING HAS TO WARM
              </span>
              <span className="inline-block shrink-0 animate-spin-slow">
                <CoasterBadge item={CAFE_MENU[k % CAFE_MENU.length]} size={64} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
