export type EyewearSilhouette =
  | "wayfarer"
  | "rectangle"
  | "aviator"
  | "square"
  | "metal";

export interface ColorOption {
  name: string;
  hex: string;
}

export interface EyewearProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  silhouette: EyewearSilhouette;
  category: string;
  image: string;
  accentBg: string;
  description: string;
  frameColors: ColorOption[];
  lensColors: ColorOption[];
  specs: {
    lensWidth: string;
    bridge: string;
    temple: string;
    material: string;
    protection: string;
  };
}

export interface CollectionCategory {
  title: string;
  subtitle: string;
  count: string;
  filterCategory: string;
  accentHex: string;
}
