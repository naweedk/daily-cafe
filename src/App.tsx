import { useState } from "react";
import type { CafeMenuItem } from "./data/cafeMenu";
import { CustomCursor } from "./components/CustomCursor";
import { PullMeMenu } from "./components/PullMeMenu";
import { HeroSection } from "./components/HeroSection";
import { ScrapbookSection } from "./components/ScrapbookSection";
import { MenuSliderSection } from "./components/MenuSliderSection";
import { GiantStorySection } from "./components/GiantStorySection";
import { FooterShowcase } from "./components/FooterShowcase";
import {
  type BagLineItem,
  CafeBagDrawer,
  MenuDetailModal,
  VisitModal,
} from "./components/ModalsAndBag";

export function App() {
  const [inspectItem, setInspectItem] = useState<CafeMenuItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const [bag, setBag] = useState<BagLineItem[]>([]);

  const handleAddToBag = (item: CafeMenuItem, option: string) => {
    setBag((prev) => {
      const idx = prev.findIndex((l) => l.item.id === item.id && l.option === option);
      if (idx >= 0) {
        return prev.map((l, i) => (i === idx ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { item, option, qty: 1 }];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (itemId: string, option: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((l) => (l.item.id === itemId && l.option === option ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0),
    );
  };

  const totalCount = bag.reduce((s, l) => s + l.qty, 0);

  return (
    <div className="relative min-h-screen bg-[#231109] selection:bg-[#FFB61D] selection:text-[#231109]">
      {/* Subtle tactile craft paper overlay across the entire viewport */}
      <div className="paper-noise" aria-hidden="true" />
      <CustomCursor />

      <PullMeMenu
        bagCount={totalCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenVisit={() => setVisitOpen(true)}
      />

      <main id="main">
        <HeroSection />
        <ScrapbookSection />
        <MenuSliderSection onExplore={(item) => setInspectItem(item)} />
        <GiantStorySection />
        <FooterShowcase
          onSelectDrink={(item) => setInspectItem(item)}
          onOpenVisit={() => setVisitOpen(true)}
        />
      </main>

      <MenuDetailModal
        item={inspectItem}
        onClose={() => setInspectItem(null)}
        onAdd={handleAddToBag}
      />

      <CafeBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setBag([])}
      />

      <VisitModal open={visitOpen} onClose={() => setVisitOpen(false)} />
    </div>
  );
}
export default App;
