import { useState } from "react";
import { Check, Clock, MapPin, Minus, Plus, ShoppingBag, X } from "lucide-react";
import type { CafeMenuItem } from "../data/cafeMenu";
import { CoasterBadge } from "./CoasterBadge";
import { cafeSound } from "../utils/cafeSound";

export interface BagLineItem {
  item: CafeMenuItem;
  option: string;
  qty: number;
}

interface MenuDetailModalProps {
  item: CafeMenuItem | null;
  onClose: () => void;
  onAdd: (item: CafeMenuItem, option: string) => void;
}

export function MenuDetailModal({ item, onClose, onAdd }: MenuDetailModalProps) {
  const [selectedOpt, setSelectedOpt] = useState(0);
  if (!item) return null;

  const option = item.options[selectedOpt] || item.options[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="crinkle-surface relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-[#231109] bg-[#FFF8EE] p-6 text-[#231109] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#231109]/10 text-[#231109] transition hover:bg-[#231109] hover:text-[#FFF8EE]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
          <div className="flex flex-col items-center sm:col-span-5">
            <img
              src={item.photos[0]}
              alt={item.name}
              className="h-52 w-52 rounded-2xl border-2 border-[#231109]/15 object-cover shadow-lg -rotate-2"
            />
            <div className="-mt-10 ml-24">
              <CoasterBadge item={item} size={88} />
            </div>
          </div>

          <div className="sm:col-span-7">
            <span
              className="inline-block rounded-full px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-wider"
              style={{ backgroundColor: item.palette.tagBg, color: item.palette.tagInk }}
            >
              {item.serving}
            </span>

            <h3 className="font-heading mt-3 text-4xl font-extrabold uppercase tracking-tight">
              {item.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#231109]/80">{item.copy}</p>
            <p className="mt-2 text-xs font-semibold text-[#231109]/65">{item.originNote}</p>

            {/* Prep Option Selector */}
            <div className="mt-5">
              <p className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#231109]/65">
                CUSTOMIZE POUR
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      cafeSound.playClink(740);
                      setSelectedOpt(idx);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      selectedOpt === idx
                        ? "bg-[#231109] text-[#FFF8EE]"
                        : "border border-[#231109]/25 bg-white text-[#231109] hover:border-[#231109]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-dotted border-[#231109]/30 pt-4">
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-widest text-[#231109]/55">
                  COUNTER PRICE
                </span>
                <span className="font-heading text-3xl font-extrabold">${item.price.toFixed(2)}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  cafeSound.playClink(880);
                  onAdd(item, option);
                  onClose();
                }}
                className="flex items-center gap-2 rounded-full bg-[#FF7A3D] px-6 py-3 font-heading text-lg font-extrabold uppercase tracking-wide text-[#231109] shadow-md transition hover:scale-105 hover:bg-[#FFB61D]"
              >
                <ShoppingBag className="h-4 w-4" />
                ADD TO TRAY
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CafeBagDrawerProps {
  open: boolean;
  items: BagLineItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, option: string, delta: number) => void;
  onClear: () => void;
}

export function CafeBagDrawer({ open, items, onClose, onUpdateQty, onClear }: CafeBagDrawerProps) {
  const [placed, setPlaced] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, l) => sum + l.item.price * l.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs" onClick={onClose}>
      <aside
        aria-label="Pickup Tray"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col justify-between bg-[#FFF8EE] p-6 text-[#231109] shadow-2xl"
      >
        <div>
          <div className="flex items-center justify-between border-b border-dotted border-[#231109]/35 pb-4">
            <div>
              <h3 className="font-heading text-3xl font-extrabold uppercase tracking-tight">
                YOUR PICKUP TRAY
              </h3>
              <p className="text-xs font-medium text-[#231109]/65">Ready in ~8 mins at the espresso bar</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close pickup tray"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#231109]/10 hover:bg-[#231109] hover:text-[#FFF8EE]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {placed ? (
            <div className="mt-12 rounded-2xl border-2 border-[#7AC73E] bg-[#E7FFA8]/55 p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#1E4205] text-[#DDFB7A]">
                <Check className="h-6 w-6" />
              </div>
              <h4 className="font-heading mt-3 text-2xl font-extrabold uppercase">ORDER TICKET #408</h4>
              <p className="mt-1 text-sm text-[#231109]/80">
                Barista ticket printed. Your drinks &amp; pastries will hit the marble pass in 8 minutes.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPlaced(false);
                  onClose();
                }}
                className="mt-4 rounded-full bg-[#231109] px-5 py-2 font-heading text-sm font-extrabold uppercase text-[#FFF8EE]"
              >
                BACK TO CAFE
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-16 text-center">
              <p className="font-script text-xl text-[#231109]/70">your tray is empty right now...</p>
              <p className="mt-2 text-xs text-[#231109]/55">
                Pick any drink or brioche in the slider and click EXPLORE to add to tray.
              </p>
            </div>
          ) : (
            <ul className="mt-5 space-y-3 overflow-y-auto max-h-[58vh] pr-1">
              {items.map((line) => (
                <li
                  key={`${line.item.id}-${line.option}`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#231109]/15 bg-white p-3 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <CoasterBadge item={line.item} size={46} />
                    <div>
                      <p className="font-heading text-lg font-extrabold uppercase leading-none">
                        {line.item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#231109]/65">{line.option}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(line.item.id, line.option, -1)}
                      aria-label="Decrease quantity"
                      className="grid h-7 w-7 place-items-center rounded-full border border-[#231109]/25 hover:bg-[#231109] hover:text-white"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center font-heading text-base font-extrabold">{line.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(line.item.id, line.option, 1)}
                      aria-label="Increase quantity"
                      className="grid h-7 w-7 place-items-center rounded-full border border-[#231109]/25 hover:bg-[#231109] hover:text-white"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !placed && (
          <div className="border-t border-dotted border-[#231109]/35 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-heading text-sm font-extrabold uppercase tracking-wider text-[#231109]/65">
                ESTIMATED TOTAL
              </span>
              <span className="font-heading text-3xl font-extrabold">${subtotal.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                cafeSound.playClink(920);
                setPlaced(true);
                onClear();
              }}
              className="mt-4 w-full rounded-full bg-[#FF7A3D] py-3.5 font-heading text-xl font-extrabold uppercase tracking-wide text-[#231109] shadow-lg transition hover:bg-[#FFB61D]"
            >
              SEND ORDER TO BAR →
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

interface VisitModalProps {
  open: boolean;
  onClose: () => void;
}

export function VisitModal({ open, onClose }: VisitModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="crinkle-surface relative w-full max-w-lg rounded-3xl border-2 border-[#231109] bg-[#FFB61D] p-7 text-[#231109] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close hours & location"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#231109]/15 hover:bg-[#231109] hover:text-[#FFF8EE]"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="font-heading text-xs font-extrabold uppercase tracking-widest">
          DAILY POUR FLAGSHIP BAR
        </span>
        <h3 className="font-heading mt-1 text-5xl font-extrabold uppercase leading-none">
          COME PULL A CHAIR
        </h3>

        <div className="mt-6 space-y-4 rounded-2xl bg-[#FFF8EE] p-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7A3D]" />
            <div>
              <p className="font-heading text-lg font-extrabold uppercase">142 MARIGOLD ALLEY</p>
              <p className="text-sm text-[#231109]/75">Courtyard Corner · Sunlit Roastery &amp; Bakery Window</p>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-dotted border-[#231109]/25 pt-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7AC73E]" />
            <div>
              <p className="font-heading text-lg font-extrabold uppercase">MON–SUN · 06:30 – 18:00</p>
              <p className="text-sm text-[#231109]/75">
                First brioche batch hits the counter at 07:00. Espresso dials tuned hourly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
