import { useState } from "react";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { cafeSound } from "../utils/cafeSound";

interface PullMeMenuProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenVisit: () => void;
}

const MENU_ITEMS = [
  { label: "ABOUT", href: "#story", thumb: "/images/cafe-gouache-card.jpg" },
  { label: "OUR MENU", href: "#menu-slider", thumb: "/images/cafe-matcha.jpg" },
  { label: "RITUALS", href: "#giant-rituals", thumb: "/images/cafe-pastry.jpg" },
  { label: "VISIT BAR", href: "#visit", thumb: "/images/cafe-cortado.jpg", action: "visit" as const },
];

/**
 * Exact structural reproduction of SweetTape's signature top-right
 * scalloped "PULL ME" hanging paper drawer (`nav.site-menu`).
 */
export function PullMeMenu({ bagCount, onOpenBag, onOpenVisit }: PullMeMenuProps) {
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(0);

  const toggleMenu = () => {
    cafeSound.playPaperPeel();
    setOpen((v) => !v);
  };

  const handleLinkClick = (item: (typeof MENU_ITEMS)[number]) => {
    cafeSound.playClink(740);
    setOpen(false);
    if (item.action === "visit") {
      onOpenVisit();
    }
  };

  return (
    <div className="fixed right-4 top-0 z-50 flex flex-col items-end sm:right-7">
      {/* Slide-down scalloped receipt paper panel */}
      <nav
        aria-label="Main Navigation"
        data-open={open ? "true" : "false"}
        className={`relative overflow-hidden bg-[#FFF8EE] text-[#231109] shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "w-[272px] sm:w-[320px] max-h-[420px] border-x-2 border-b-2 border-[#231109]/15" : "w-[116px] max-h-0 border-0"
        }`}
        style={{
          borderBottomLeftRadius: open ? "10px" : "0px",
          borderBottomRightRadius: open ? "10px" : "0px",
        }}
      >
        <div className="px-5 pt-4 pb-6">
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-widest text-[#231109]/55">
            <span>DAILY POUR™ ROASTERY</span>
            <span>EST. 06:30</span>
          </div>

          <ul className="divide-y divide-dotted divide-[#231109]/35">
            {MENU_ITEMS.map((item, idx) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onClick={(e) => {
                    if (item.action === "visit") e.preventDefault();
                    handleLinkClick(item);
                  }}
                  className="group flex items-center justify-between py-3 text-[#231109] transition-colors hover:text-[#FF7A3D]"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-9 overflow-hidden rounded-lg border border-[#231109]/15 transition-all duration-300 ${
                        hoveredIdx === idx ? "scale-100 opacity-100 rotate-[-4deg]" : "scale-75 opacity-60 rotate-3"
                      }`}
                    >
                      <img src={item.thumb} alt="" className="h-full w-full object-cover" />
                    </span>
                    <span className="font-heading text-[26px] font-extrabold tracking-tight leading-none">
                      {item.label}
                    </span>
                  </div>

                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#7AC73E] text-[#1E4205] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FF7A3D] group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.6]" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* Compact pickup bag quick trigger inside drawer */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenBag();
            }}
            className="mt-3 flex w-full items-center justify-between rounded-lg bg-[#231109] px-3.5 py-2.5 text-xs font-bold tracking-wide text-[#FFF6E8] transition hover:bg-[#3A1D10]"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-3.5 w-3.5 text-[#FF7A3D]" />
              PICKUP TRAY
            </span>
            <span className="rounded-full bg-[#FF7A3D] px-2 py-0.5 text-[11px] font-extrabold text-[#231109]">
              {bagCount}
            </span>
          </button>
        </div>
      </nav>

      {/* Hanging notched "PULL ME" tab + floating pickup bag pill */}
      <div className="flex items-start gap-2">
        {bagCount > 0 && !open && (
          <button
            type="button"
            onClick={() => {
              cafeSound.playClink(820);
              onOpenBag();
            }}
            className="mt-2.5 flex items-center gap-1.5 rounded-full border-2 border-[#231109] bg-[#FFF8EE] px-3 py-1.5 text-xs font-extrabold tracking-tight text-[#231109] shadow-md transition hover:scale-105"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#FF7A3D]" />
            <span>TRAY ({bagCount})</span>
          </button>
        )}

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={open}
          className="menu-tab pull-tab-notch relative flex h-[58px] w-[112px] flex-col items-center justify-start bg-[#FFF8EE] px-3 pt-2.5 text-[#231109] shadow-lg transition-transform duration-300 hover:translate-y-1"
        >
          <span className="dotted-h mb-1.5 w-full text-[#231109]" />
          <span className="font-heading text-[17px] font-extrabold tracking-wide leading-none">
            {open ? "CLOSE ME" : "PULL ME"}
          </span>
        </button>
      </div>
    </div>
  );
}
