import { Product } from "@/types/product";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=600&h=600&fit=crop&auto=format&q=80`;

export const products: Product[] = [
  // ── Bracelets ──
  {
    id: "b1",
    name: "Rainbow Clay Bracelet",
    description:
      "A vibrant mix of hand-rolled clay beads in every colour of the rainbow. Choose your own colour combination to make it truly yours.",
    price: 4.5,
    image: img("photo-1592330635702-aa49ad1e2c94"),
    category: "bracelet",
    material: "Clay Beads",
    customizable: true,
    personalizable: true,
    colors: ["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF", "#FFC8DD"],
  },
  {
    id: "b2",
    name: "Ocean Crystal Bracelet",
    description:
      "Shimmering crystal beads in ocean blues and teals, strung on strong elastic for a comfortable fit.",
    price: 6.0,
    image: img("photo-1636692323820-2dad1788c06e"),
    category: "bracelet",
    material: "Crystal Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "b3",
    name: "Sunset Bead Bracelet",
    description:
      "Warm sunset tones in hand-shaped clay beads. Add a name or short message on a special letter bead.",
    price: 4.0,
    image: img("photo-1769228092677-9f2d7d7c19f3"),
    category: "bracelet",
    material: "Clay Beads",
    customizable: false,
    personalizable: true,
  },
  {
    id: "b4",
    name: "Friendship Loom Bracelet",
    description:
      "Classic woven loom band bracelet — perfect for sharing with your best friend. Comes as a pair!",
    price: 3.5,
    image: img("photo-1766560359421-e1df6831b545"),
    category: "bracelet",
    material: "Loom Bands",
    customizable: false,
    personalizable: false,
  },
  {
    id: "b5",
    name: "Gemstone Charm Bracelet",
    description:
      "Real semi-precious crystal beads with a charm of your choice. Pick your favourite gemstone colour.",
    price: 7.0,
    image: img("photo-1706196739260-1568b1cf4acd"),
    category: "bracelet",
    material: "Crystal Beads",
    customizable: true,
    personalizable: true,
    colors: ["#C9B1FF", "#A2D2FF", "#FFB5A7", "#B5EAD7", "#FFEAA7"],
  },
  {
    id: "b6",
    name: "Pastel Dream Bracelet",
    description:
      "Soft pastel clay beads in mint, lavender, and blush. Add your name in letter beads for a personal touch.",
    price: 5.0,
    image: img("photo-1723144290795-bccf50a6bc19"),
    category: "bracelet",
    material: "Clay Beads",
    customizable: false,
    personalizable: true,
  },
  {
    id: "b7",
    name: "Rainbow Loom Bracelet",
    description:
      "A bright and cheerful loom band bracelet in rainbow colours. Where my love for jewelry began!",
    price: 3.0,
    image: img("photo-1766560360087-b97dc4cc40c7"),
    category: "bracelet",
    material: "Loom Bands",
    customizable: false,
    personalizable: false,
  },
  {
    id: "b8",
    name: "Crystal Stack Set",
    description:
      "A set of three matching crystal bead bracelets that look amazing stacked together. Choose your colour theme.",
    price: 12.0,
    image: img("photo-1575486684334-589b53ea4c80"),
    category: "bracelet",
    material: "Crystal Beads",
    customizable: true,
    personalizable: false,
    colors: ["#FFB5A7", "#A2D2FF", "#B5EAD7", "#C9B1FF", "#FFEAA7", "#FFC8DD"],
  },

  // ── Necklaces ──
  {
    id: "n1",
    name: "Beaded Statement Necklace",
    description:
      "A bold and beautiful necklace with chunky clay beads in eye-catching colours. A real head-turner!",
    price: 8.0,
    image: img("photo-1579724449219-8da6b76bef68"),
    category: "necklace",
    material: "Clay Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "n2",
    name: "Crystal Pendant Necklace",
    description:
      "A delicate crystal bead necklace with a special pendant. Add initials to the pendant for a personal gift.",
    price: 7.5,
    image: img("photo-1585506172580-9564a524231f"),
    category: "necklace",
    material: "Crystal Beads",
    customizable: false,
    personalizable: true,
  },
  {
    id: "n3",
    name: "Clay Charm Necklace",
    description:
      "Colourful clay beads with handmade charm pendants. Pick your bead colours and charm shape.",
    price: 6.0,
    image: img("photo-1618575203209-68ac6658d678"),
    category: "necklace",
    material: "Clay Beads",
    customizable: true,
    personalizable: true,
    colors: ["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF"],
  },
  {
    id: "n4",
    name: "Layered Bead Necklace",
    description:
      "Two beautiful strands of mixed beads that layer perfectly together. Crystal and clay beads combined.",
    price: 9.0,
    image: img("photo-1630250207623-4483fd9077a1"),
    category: "necklace",
    material: "Mixed Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "n5",
    name: "Mini Pearl Necklace",
    description:
      "Dainty crystal pearl beads on a fine cord. Simple, elegant, and perfect for everyday wear.",
    price: 5.5,
    image: img("photo-1585409351049-f0d83b76c5dc"),
    category: "necklace",
    material: "Crystal Beads",
    customizable: false,
    personalizable: false,
  },

  // ── Rings ──
  {
    id: "r1",
    name: "Flower Bead Ring",
    description:
      "A sweet little ring made with tiny clay beads arranged in a flower shape. Adjustable to fit any finger.",
    price: 3.5,
    image: img("photo-1603821317781-d252fcc18180"),
    category: "ring",
    material: "Clay Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "r2",
    name: "Crystal Band Ring",
    description:
      "Sparkling crystal beads woven into a stretchy band ring. Choose your crystal colour!",
    price: 4.0,
    image: img("photo-1573770403113-8e370c14c4b3"),
    category: "ring",
    material: "Crystal Beads",
    customizable: true,
    personalizable: false,
    colors: ["#C9B1FF", "#A2D2FF", "#FFB5A7", "#B5EAD7", "#FFC8DD"],
  },
  {
    id: "r3",
    name: "Woven Loom Ring",
    description:
      "A fun and colourful ring woven from loom bands. Lightweight and comfortable to wear all day.",
    price: 2.5,
    image: img("photo-1617602398004-53db5650e831"),
    category: "ring",
    material: "Loom Bands",
    customizable: false,
    personalizable: false,
  },
  {
    id: "r4",
    name: "Stacking Ring Set",
    description:
      "A set of three dainty beaded rings that look gorgeous stacked or worn separately. Add a name bead!",
    price: 8.0,
    image: img("photo-1562676468-66ce8e71a847"),
    category: "ring",
    material: "Mixed Beads",
    customizable: false,
    personalizable: true,
  },

  // ── Earrings ──
  {
    id: "e1",
    name: "Clay Drop Earrings",
    description:
      "Lightweight clay bead drop earrings in gorgeous pastel colours. Choose your favourite shade!",
    price: 4.5,
    image: img("photo-1602232954141-39a24b436a2c"),
    category: "earring",
    material: "Clay Beads",
    customizable: true,
    personalizable: false,
    colors: ["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF", "#FFC8DD"],
  },
  {
    id: "e2",
    name: "Crystal Dangle Earrings",
    description:
      "Sparkling crystal bead earrings that catch the light with every movement. Perfect for special occasions.",
    price: 6.0,
    image: img("photo-1584948221378-93841f589fb7"),
    category: "earring",
    material: "Crystal Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "e3",
    name: "Rainbow Hoop Earrings",
    description:
      "Mini hoop earrings wrapped with tiny colourful clay beads. A fun pop of colour for every day!",
    price: 5.0,
    image: img("photo-1574362178852-1312411f9dd2"),
    category: "earring",
    material: "Clay Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "e4",
    name: "Beaded Stud Earrings",
    description:
      "Cute and simple crystal bead studs. Pick your crystal colour to match any outfit.",
    price: 3.5,
    image: img("photo-1652034277430-48daef4a6d9a"),
    category: "earring",
    material: "Crystal Beads",
    customizable: true,
    personalizable: false,
    colors: ["#C9B1FF", "#A2D2FF", "#FFB5A7", "#B5EAD7", "#FFC8DD"],
  },
  {
    id: "e5",
    name: "Flower Clay Studs",
    description:
      "Adorable little flower-shaped earrings made from hand-rolled clay. Each pair is totally unique!",
    price: 4.0,
    image: img("photo-1597606475486-50dec8f55d3c"),
    category: "earring",
    material: "Clay Beads",
    customizable: false,
    personalizable: false,
  },
  {
    id: "e6",
    name: "Mixed Bead Tassel Earrings",
    description:
      "Statement tassel earrings with a mix of crystal and clay beads. Bold, fun, and eye-catching!",
    price: 7.0,
    image: img("photo-1560577938-a5ed9b19fe12"),
    category: "earring",
    material: "Mixed Beads",
    customizable: true,
    personalizable: false,
    colors: ["#FFB5A7", "#FFEAA7", "#B5EAD7", "#A2D2FF", "#C9B1FF"],
  },
];

export const bracelets = products.filter((p) => p.category === "bracelet");
export const necklaces = products.filter((p) => p.category === "necklace");
export const rings = products.filter((p) => p.category === "ring");
export const earrings = products.filter((p) => p.category === "earring");
