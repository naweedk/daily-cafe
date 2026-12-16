export type CafeObjectKind =
  | "matcha-glass"
  | "yuzu-tonic"
  | "cortado-cup"
  | "sesame-tumbler"
  | "brioche-ring"
  | "cold-brew-float";

export interface CafeMenuItem {
  id: string;
  name: string;
  shortLabel: string;
  specText: string;
  coasterTag: string;
  word: string; // Big layered kinetic word behind the hero item
  eyebrow: string;
  price: number;
  serving: string;
  tags: [string, string, string];
  copy: string;
  originNote: string;
  options: string[];
  kind: CafeObjectKind;
  palette: {
    bg: string;
    ring: string;
    word: string;
    tagBg: string;
    tagInk: string;
    ink: string;
    coasterPrimary: string;
    coasterSecondary: string;
    cupPrimary: string;
    cupSecondary: string;
    cupAccent: string;
  };
  photos: [string, string];
  tapeStyle: "kraft" | "cream" | "charcoal" | "pink";
}

export const CAFE_MENU: CafeMenuItem[] = [
  {
    id: "dirty-matcha",
    name: "Dirty Matcha",
    shortLabel: "UJI MATCHA",
    specText: "STONE-MILLED • DOUBLE RISTRETTO • 350ML",
    coasterTag: "ICED • OAT",
    word: "earthy",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 6.5,
    serving: "Iced 12oz · Stone-whisked",
    tags: ["STONE-GROUND", "OAT MILK", "DOUBLE RISTRETTO"],
    copy: "First-harvest Uji whisked cold over oat milk, then crowned with syrupy washed Ethiopian ristretto. Grassy. Silky. Zero crash.",
    originNote: "Kyoto shaded tencha leaves + Washed Guji espresso pulled at 9 bars.",
    options: ["Oat Barista", "Whole Dairy", "Extra Shot"],
    kind: "matcha-glass",
    palette: {
      bg: "#7AC73E",
      ring: "#E7FFA8",
      word: "#33690B",
      tagBg: "#214A05",
      tagInk: "#DCFF9E",
      ink: "#1E4205",
      coasterPrimary: "#DDFB7A",
      coasterSecondary: "#1D4204",
      cupPrimary: "#5FB42D",
      cupSecondary: "#F7F1E3",
      cupAccent: "#3E1E0E",
    },
    photos: ["/images/cafe-matcha.jpg", "/images/cafe-pour-over.jpg"],
    tapeStyle: "cream",
  },
  {
    id: "yuzu-tonic",
    name: "Yuzu Espresso Tonic",
    shortLabel: "YUZU TONIC",
    specText: "COLD SPARKLE • CITRUS PEEL • 350ML",
    coasterTag: "SPARKLING",
    word: "bright",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 6.25,
    serving: "Iced 12oz · Flash-chilled",
    tags: ["COLD SPARKLE", "YUZU PEEL", "SINGLE ORIGIN"],
    copy: "House-pressed Kochi yuzu cordial over dry botanical tonic and bright Kenya AA espresso. Crisp fizz with honeyed bergamot snap.",
    originNote: "Kochi mountain yuzu juice + washed Kenya Nyeri filter-roast espresso.",
    options: ["Yuzu Standard", "Rosemary Sprig", "Decaf Pull"],
    kind: "yuzu-tonic",
    palette: {
      bg: "#FFB61D",
      ring: "#FFF3AF",
      word: "#C66700",
      tagBg: "#4B2500",
      tagInk: "#FFE99B",
      ink: "#3C1E00",
      coasterPrimary: "#FFF099",
      coasterSecondary: "#3B1E00",
      cupPrimary: "#FF9F1C",
      cupSecondary: "#FFEAA7",
      cupAccent: "#2A1508",
    },
    photos: ["/images/cafe-espresso-tonic.jpg", "/images/cafe-matcha.jpg"],
    tapeStyle: "kraft",
  },
  {
    id: "brown-sugar-cortado",
    name: "Brown Sugar Cortado",
    shortLabel: "CORTADO",
    specText: "TORCHED CREMA • 1:1 MICROFOAM • 150ML",
    coasterTag: "HOT • HOUSE",
    word: "velvet",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 5.25,
    serving: "Hot 5oz · Ceramic Demitasse",
    tags: ["TORCHED SUGAR", "MICROFOAM", "BOLD FINISH"],
    copy: "Equal parts syrupy double espresso and caramelized muslin milk dusted with Ceylon cinnamon and cracked Okinawa kokuto sugar.",
    originNote: "Caramelized Brazil Cerrado + honey-processed Colombian roast.",
    options: ["Hot Ceramic", "Iced Cortado", "Oat Microfoam"],
    kind: "cortado-cup",
    palette: {
      bg: "#DF673C",
      ring: "#FFE1CE",
      word: "#8B270A",
      tagBg: "#331106",
      tagInk: "#FFD7BF",
      ink: "#2F0E04",
      coasterPrimary: "#FFD9C2",
      coasterSecondary: "#341005",
      cupPrimary: "#FFF7EE",
      cupSecondary: "#7A381D",
      cupAccent: "#D48844",
    },
    photos: ["/images/cafe-cortado.jpg", "/images/cafe-sesame-cortado.jpg"],
    tapeStyle: "cream",
  },
  {
    id: "black-sesame-latte",
    name: "Black Sesame Latte",
    shortLabel: "BLACK SESAME",
    specText: "ROASTED KUROGOMA • VELVET FOAM • 320ML",
    coasterTag: "NUTTY • ROAST",
    word: "roasty",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 6.75,
    serving: "Iced or Hot · 11oz",
    tags: ["STONE-MILLED", "NUTTY CREMA", "ZERO BITTER"],
    copy: "Slow-toasted black sesame paste whipped into glossy dark foam over silky cold brew concentrate and vanilla bean oat milk.",
    originNote: "Small-batch stone-ground kurogoma paste blended daily behind the bar.",
    options: ["Iced Layered", "Steamed Hot", "Salted Cream Cap"],
    kind: "sesame-tumbler",
    palette: {
      bg: "#26283E",
      ring: "#CFD3F7",
      word: "#131426",
      tagBg: "#121324",
      tagInk: "#D9DCFA",
      ink: "#F4F5FF",
      coasterPrimary: "#D7DAFA",
      coasterSecondary: "#15162B",
      cupPrimary: "#1D1E26",
      cupSecondary: "#D9DCE6",
      cupAccent: "#B89B5E",
    },
    photos: ["/images/cafe-sesame-cortado.jpg", "/images/cafe-pour-over.jpg"],
    tapeStyle: "charcoal",
  },
  {
    id: "strawberry-brioche",
    name: "Cloud Brioche",
    shortLabel: "CLOUD BRIOCHE",
    specText: "24HR FERMENT • BERRY GLAZE • FRESH 07:00",
    coasterTag: "WARM BAKE",
    word: "fluffy",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 5.5,
    serving: "Single Pastry · Warm from Rack",
    tags: ["CULTURED BUTTER", "BERRY COMPOTE", "WARM GLAZE"],
    copy: "Feather-light 24-hour sourdough brioche ring dipped in crushed strawberry buttermilk icing and freeze-dried berry crunch.",
    originNote: "French Normandy butter, stoneground pastry flour, morning macerated berries.",
    options: ["Single Ring", "Box of 4", "With Espresso"],
    kind: "brioche-ring",
    palette: {
      bg: "#FF5C8D",
      ring: "#FFD6E3",
      word: "#A11442",
      tagBg: "#49061B",
      tagInk: "#FFD9E5",
      ink: "#3F0518",
      coasterPrimary: "#FFD9E6",
      coasterSecondary: "#45061B",
      cupPrimary: "#FF7BA5",
      cupSecondary: "#DDA169",
      cupAccent: "#FFF5F7",
    },
    photos: ["/images/cafe-pastry.jpg", "/images/cafe-tray-showcase.jpg"],
    tapeStyle: "pink",
  },
  {
    id: "cold-brew-float",
    name: "Cold Brew Float",
    shortLabel: "BREW FLOAT",
    specText: "18-HOUR STEEP • VANILLA GELATO • 360ML",
    coasterTag: "AFOGATO • COLD",
    word: "chilled",
    eyebrow: "MEET THE DAILY RITUAL",
    price: 6.95,
    serving: "Chilled Glass · Scoop On Top",
    tags: ["18-HOUR STEEP", "VANILLA BEAN", "SMOOTH KICK"],
    copy: "Chocolatey 18-hour cold brew infused with toasted chicory and topped with a generous scoop of Madagascar vanilla bean gelato.",
    originNote: "Sumatra Gayo + Huehuetenango blend cold-steeped at 4°C overnight.",
    options: ["Vanilla Scoop", "Salted Caramel", "Float + Cookie"],
    kind: "cold-brew-float",
    palette: {
      bg: "#387BFF",
      ring: "#CEE0FF",
      word: "#0D3A9E",
      tagBg: "#08205C",
      tagInk: "#CFE0FF",
      ink: "#071C52",
      coasterPrimary: "#CFE0FF",
      coasterSecondary: "#09215D",
      cupPrimary: "#3B2316",
      cupSecondary: "#FFF7E6",
      cupAccent: "#7BB1FF",
    },
    photos: ["/images/cafe-cold-brew.jpg", "/images/cafe-espresso-tonic.jpg"],
    tapeStyle: "cream",
  },
];
