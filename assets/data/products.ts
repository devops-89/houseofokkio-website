import {
  EyewearProduct,
  CollectionCategory,
  EyewearSilhouette,
  ColorOption,
} from "@/types/product";

export type {
  EyewearProduct,
  CollectionCategory,
  EyewearSilhouette,
  ColorOption,
};

export const PRODUCTS: EyewearProduct[] = [
  {
    id: "okkio-01",
    slug: "classic-wayfarer",
    name: "Okkio 01 — Classic Wayfarer",
    subtitle: "Architectural Acetate Silhouette",
    price: 380,
    silhouette: "wayfarer",
    category: "Unisex Collection",
    image: "/images/products/1.png",
    accentBg: "radial-gradient(circle at 55% 45%, #26221E 0%, #070707 72%)",
    description:
      "Hand-finished Italian acetate with a sculpted keyhole bridge, five-barrel titanium hinges, and precision-tinted mineral glass lenses.",
    frameColors: [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Havana Tortoise", hex: "#4A2C18" },
      { name: "Warm Ivory", hex: "#E5DFD3" },
      { name: "Slate Charcoal", hex: "#2E3033" },
    ],
    lensColors: [
      { name: "Onyx Smoke", hex: "#16181A" },
      { name: "Amber Gradient", hex: "#8B5A2B" },
      { name: "Forest Tint", hex: "#1D332A" },
      { name: "Cobalt Mirror", hex: "#1B3B5A" },
    ],
    specs: {
      lensWidth: "52 mm",
      bridge: "21 mm",
      temple: "145 mm",
      material: "8mm Cured Mazzucchelli Acetate",
      protection: "100% UVA / UVB + Anti-Reflective",
    },
  },
  {
    id: "okkio-02",
    slug: "modern-rectangle",
    name: "Okkio 02 — Modern Rectangle",
    subtitle: "Sharp Low-Profile Geometry",
    price: 410,
    silhouette: "rectangle",
    category: "Men's Eyewear",
    image: "/images/products/2.png",
    accentBg: "radial-gradient(circle at 55% 45%, #1A2026 0%, #070707 72%)",
    description:
      "A contemporary narrow-profile frame defined by crisp beveled edges, balanced weight distribution, and high-contrast optical clarity.",
    frameColors: [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Espresso", hex: "#2B1D16" },
      { name: "Smoked Quartz", hex: "#4D4B48" },
    ],
    lensColors: [
      { name: "Onyx Smoke", hex: "#16181A" },
      { name: "Champagne Tint", hex: "#9E825C" },
      { name: "Clear Optical", hex: "#DDE4E8" },
    ],
    specs: {
      lensWidth: "54 mm",
      bridge: "19 mm",
      temple: "148 mm",
      material: "High-Density Cellulose Acetate",
      protection: "100% UVA / UVB + Blue Light Filter",
    },
  },
  {
    id: "okkio-03",
    slug: "premium-aviator",
    name: "Okkio 03 — Premium Aviator",
    subtitle: "Double-Bridge Titanium",
    price: 440,
    silhouette: "aviator",
    category: "Premium Sunglasses",
    image: "/images/products/3.png",
    accentBg: "radial-gradient(circle at 55% 45%, #292217 0%, #070707 72%)",
    description:
      "Featherlight Japanese titanium construction paired with a sculpted double brow bar and custom-engraved nose pads for effortless poise.",
    frameColors: [
      { name: "Brushed Gold", hex: "#C8B08A" },
      { name: "Gunmetal", hex: "#3A3D40" },
      { name: "Matte Obsidian", hex: "#161616" },
    ],
    lensColors: [
      { name: "G-15 Green", hex: "#1F362C" },
      { name: "Warm Sepia", hex: "#6B4423" },
      { name: "Onyx Smoke", hex: "#16181A" },
    ],
    specs: {
      lensWidth: "56 mm",
      bridge: "17 mm",
      temple: "145 mm",
      material: "Beta-Titanium Alloy",
      protection: "100% UVA / UVB Polarized",
    },
  },
  {
    id: "okkio-04",
    slug: "oversized-square",
    name: "Okkio 04 — Oversized Square",
    subtitle: "Bold Editorial Volume",
    price: 420,
    silhouette: "square",
    category: "Women's Eyewear",
    image: "/images/products/4.png",
    accentBg: "radial-gradient(circle at 55% 45%, #27191D 0%, #070707 72%)",
    description:
      "Sculptural oversized proportions with softened interior bevels, wide temples, and a commanding presence designed for daylight drama.",
    frameColors: [
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Burgundy Noir", hex: "#3D181E" },
      { name: "Warm Ivory", hex: "#E5DFD3" },
    ],
    lensColors: [
      { name: "Onyx Smoke", hex: "#16181A" },
      { name: "Rose Dusk", hex: "#7A484E" },
      { name: "Amber Gradient", hex: "#8B5A2B" },
    ],
    specs: {
      lensWidth: "55 mm",
      bridge: "20 mm",
      temple: "145 mm",
      material: "Sculpted Italian Acetate",
      protection: "100% UVA / UVB + Oleophobic",
    },
  },
  {
    id: "okkio-05",
    slug: "minimal-metal",
    name: "Okkio 05 — Minimal Metal Frame",
    subtitle: "Precision Wireframe",
    price: 395,
    silhouette: "metal",
    category: "Optical Frames",
    image: "/images/products/5.png",
    accentBg: "radial-gradient(circle at 55% 45%, #1E2022 0%, #070707 72%)",
    description:
      "Ultra-thin architectural wireframes engineered for weightless all-day wear, featuring micro-hinges and subtle temple-tip counterweights.",
    frameColors: [
      { name: "Champagne Gold", hex: "#C8B08A" },
      { name: "Brushed Silver", hex: "#A8ACB0" },
      { name: "Matte Black", hex: "#181818" },
    ],
    lensColors: [
      { name: "Clear Optical", hex: "#DDE4E8" },
      { name: "Light Smoke", hex: "#3B4045" },
      { name: "Champagne Tint", hex: "#9E825C" },
    ],
    specs: {
      lensWidth: "50 mm",
      bridge: "20 mm",
      temple: "145 mm",
      material: "Surgical-Grade Titanium",
      protection: "Anti-Reflective + UV400",
    },
  },
];

export const COLLECTIONS: CollectionCategory[] = [
  {
    title: "Men's Eyewear",
    subtitle: "Structured silhouettes & architectural titanium",
    count: "01",
    filterCategory: "Men's Eyewear",
    accentHex: "#1C1D1F",
  },
  {
    title: "Women's Eyewear",
    subtitle: "Sculptural volume & refined proportions",
    count: "02",
    filterCategory: "Women's Eyewear",
    accentHex: "#241B1D",
  },
  {
    title: "Unisex Collection",
    subtitle: "Timeless forms balanced for every face",
    count: "03",
    filterCategory: "Unisex Collection",
    accentHex: "#1A1917",
  },
  {
    title: "Premium Sunglasses",
    subtitle: "Mineral glass lenses with studio-grade tinting",
    count: "04",
    filterCategory: "Premium Sunglasses",
    accentHex: "#191E1C",
  },
  {
    title: "Optical Frames",
    subtitle: "Featherweight daily clarity & precision hinges",
    count: "05",
    filterCategory: "Optical Frames",
    accentHex: "#1C1C21",
  },
];
