export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: "bracelet" | "necklace" | "ring" | "earring";
  material: "Clay Beads" | "Crystal Beads" | "Loom Bands" | "Mixed Beads";
  customizable: boolean;
  personalizable: boolean;
  colors?: string[];
}
