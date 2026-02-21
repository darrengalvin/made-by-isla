import { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { earrings } from "@/data/products";

export const metadata: Metadata = {
  title: "Earrings | Made by Isla",
  description:
    "Handmade earrings by Isla — colourful drops, studs, and hoops crafted with beads and love.",
};

export default function EarringsPage() {
  return (
    <CategoryPage
      title="Earrings"
      description="Colourful drops, sparkling studs, and pretty hoops — handmade earrings that add a little magic to every outfit."
      products={earrings}
      accentColor="#FFC8DD"
    />
  );
}
